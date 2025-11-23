import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { ResData } from 'src/common/response-data/ResData';
import { UpdateUserDto } from '../dto/update-user.dto';
import { CreateStudentDto } from './dto/create-student.dto';
import { StudentLoginDto } from './dto/student-login.dto';
import { LoginResponse } from 'src/common/interfaces/LoginResponse';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { RoleEnum } from 'src/common/enums/RoleEnum';


@Injectable()
export class StudentsService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        private jwtService: JwtService,
        private configService: ConfigService,
    ) { }

    async create(createStudentDto: CreateStudentDto): Promise<ResData<Omit<User, 'password'>>> {
        const { email, password, phone, fullName, teacherId, passportSeries } = createStudentDto;

        const student = await this.userRepository.findOne({ where: [{ email }, { phone }] })
        if (student) throw new ConflictException('Student already exists!')

        const passport = await this.userRepository.findOne({ where: { passportSeries: passportSeries } })
        if (passport) throw new ConflictException('Passport series already exists!')

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = this.userRepository.create({
            email: email.trim(),
            phone: phone.trim(),
            passportSeries: passportSeries?.trim(),
            fullName,
            password: hashedPassword,
            teacherId,
            roleEnum: RoleEnum.STUDENT,
        })

        const savedUser = await this.userRepository.save(user)
        const { password: _, ...withoutPassword } = savedUser;

        return new ResData('Student created successfully!', 201, withoutPassword);
    }

    async login(login: StudentLoginDto): Promise<ResData<LoginResponse>> {
        const { emailOrPhone, password } = login;

        const user = await this.userRepository.findOne({ where: [{ email: emailOrPhone }, { phone: emailOrPhone }] });
        if (!user) {
            throw new NotFoundException('No student found!');
        }

        if (user.roleEnum !== RoleEnum.STUDENT) {
            throw new ConflictException('Only a student can log in here!');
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


        return new ResData('Student Logged in successfully!', 200, {
            user: safeUser,
            accessToken,
            refreshToken,
        });
    }

    async findAll(teacherId: string): Promise<ResData<Omit<User, 'password'>[]>> {

        const allStudents = await this.userRepository.find({
            where: { teacherId, roleEnum: RoleEnum.STUDENT }
        })

        if (allStudents.length === 0) return new ResData('No students found!', 200, [])

        const safeUser = allStudents.map(({ password, ...rest }) => rest)
        return new ResData('Students have been found successfully!', 200, safeUser);
    }

    async findOne(id: string): Promise<ResData<Omit<User, 'password'>>> {
        const student = await this.userRepository.findOne({ where: { id, roleEnum: RoleEnum.STUDENT } })
        if (!student) throw new NotFoundException('No student found!')

        const { password, ...safeUser } = student;
        return new ResData('Student has been found successfully!', 200, safeUser);
    }

    async update(id: string, dto: UpdateUserDto): Promise<ResData<Omit<User, 'password'>>> {

        const user = await this.userRepository.findOne({ where: { id, roleEnum: RoleEnum.STUDENT } })
        if (!user) throw new NotFoundException('No student found!')

        const { fullName, phone, passportSeries } = dto
        Object.assign(user, {
            fullName: fullName?.trim(),
            phone: phone?.trim(),
            passportSeries: passportSeries?.trim()
        })
        const savedUser = await this.userRepository.save(user)

        const { password, ...safeUser } = savedUser;
        return new ResData('Student has been updated successfully!', 200, safeUser);
    }

    async remove(id: string): Promise<ResData<null>> {
        const student = await this.userRepository.findOne({ where: { id, roleEnum: RoleEnum.STUDENT } })
        if (!student) throw new NotFoundException('No student found!')

        await this.userRepository.delete(id)
        return new ResData('Student deleted', 200, null);
    }
}
