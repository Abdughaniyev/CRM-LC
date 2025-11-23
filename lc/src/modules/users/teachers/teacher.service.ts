import { BadRequestException, ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { ResData } from 'src/common/response-data/ResData';
import { UpdateUserDto } from '../dto/update-user.dto';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { Branch } from 'src/modules/branches/entities/branch.entity';
import * as bcrypt from 'bcrypt';
import { RoleEnum } from 'src/common/enums/RoleEnum';
import { TeacherLoginDto } from './dto/teacher-login.dto';
import { LoginResponse } from 'src/common/interfaces/LoginResponse';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';


@Injectable()
export class TeachersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        @InjectRepository(Branch) private readonly branchRepository: Repository<Branch>,
        private jwtService: JwtService,
        private configService: ConfigService,
    ) { }

    async create(createTeacherDto: CreateTeacherDto): Promise<ResData<Omit<User, 'password'>>> {
        const { email, password, phone, fullName, branchId, passportSeries } = createTeacherDto;

        if (!passportSeries?.trim()) {
            throw new BadRequestException('Passport series is required');
        }
        const trimmedPassport = passportSeries.trim();
        await this.userRepository.findOne({ where: { passportSeries: trimmedPassport } });

        const branch = await this.branchRepository.findOne({ where: { id: branchId } });
        if (!branch) throw new NotFoundException('No branch found');

        const exists = await this.userRepository.findOne({
            where: [{ email: email.trim() }, { phone: phone.trim() }],
        });
        if (exists) throw new ConflictException('Teacher already exists!');

        const hashedPassword = await bcrypt.hash(password, 10);
        const teacher = this.userRepository.create({
            fullName: fullName.trim(),
            email: email.trim(),
            phone: phone.trim(),
            password: hashedPassword,
            roleEnum: RoleEnum.TEACHER,
            branchId,
            passportSeries: passportSeries.trim(),
        });

        const savedTeacher = await this.userRepository.save(teacher);
        const { password: _, ...teacherData } = savedTeacher;
        return new ResData('Teacher has been created successfully!', 201, teacherData);
    }


    async login(login: TeacherLoginDto): Promise<ResData<LoginResponse>> {
        const { emailOrPhone, password } = login;

        const user = await this.userRepository.findOne({ where: [{ email: emailOrPhone }, { phone: emailOrPhone }] });
        if (!user) {
            throw new NotFoundException('No teacher found!');
        }

        if (user.roleEnum !== RoleEnum.TEACHER) {
            throw new ConflictException('Only teacher can log in here!');
        }

        const isMatchPassword = await bcrypt.compare(password, user.password);
        if (!isMatchPassword) {
            throw new UnauthorizedException('Invalid password!');
        }

        const payload = { sub: user.id, email: user.email, roleEnum: user.roleEnum };


        const accessToken = this.jwtService.sign(payload, {
            secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
            expiresIn: this.configService.get<string>('JWT_ACCESS_EXPIRES'),
        });

        const refreshToken = this.jwtService.sign(payload, {
            secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
            expiresIn: this.configService.get<string>('JWT_REFRESH_EXPIRES'),
        });

        const safeUser = {
            id: user.id,
            fullName: user.fullName,
            email: user.email,
            phone: user.phone,
            roleEnum: user.roleEnum,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        };


        return new ResData('Teacher Logged in successfully!', 200, {
            user: safeUser,
            accessToken,
            refreshToken,
        });
    }

    async findAll(branchId: string): Promise<ResData<Omit<User, 'password'>[]>> {
        const allTeachers = await this.userRepository.find({
            where: {
                roleEnum: RoleEnum.TEACHER,
                branchId: branchId,
            }
        })
        if (allTeachers.length === 0) {
            return new ResData('No teacher found!', 200, [])
        }
        const safeTeachers = allTeachers.map(({ password, ...rest }) => rest);
        return new ResData('All teacher have been found successfully', 200, safeTeachers);
    }

    async findOne(id: string): Promise<ResData<Omit<User, 'password'>>> {
        const teacher = await this.userRepository.findOne({ where: { id, roleEnum: RoleEnum.TEACHER } })
        if (!teacher) throw new NotFoundException('No teacher found!')
        const { password, ...safeData } = teacher;
        return new ResData('Teacher has been found successfully', 200, safeData);
    }

    async update(id: string, updateUserDto: UpdateUserDto): Promise<ResData<Partial<User>>> {

        const teacher = await this.userRepository.findOne({ where: { id, roleEnum: RoleEnum.TEACHER } })
        if (!teacher) {
            throw new NotFoundException('No teacher found!')
        }

        const { fullName, phone, passportSeries } = updateUserDto;

        Object.assign(teacher, { fullName, phone, passportSeries })
        const updatedTeacher = await this.userRepository.save(teacher)
        const { password, ...safeTeacher } = updatedTeacher;
        return new ResData('Teacher has been updated successfully', 200, safeTeacher);
    }

    async remove(id: string): Promise<ResData<null>> {
        const teacher = await this.userRepository.findOne({ where: { id, roleEnum: RoleEnum.TEACHER } })
        if (!teacher) {
            throw new NotFoundException('No teacher found!')
        }
        await this.userRepository.delete(id)

        return new ResData('Teacher has been deleted successfully', 200, null);
    }
}
