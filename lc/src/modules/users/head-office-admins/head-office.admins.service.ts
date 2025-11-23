import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "../entities/user.entity";
import { Not, Repository } from "typeorm";
import { ResData } from "src/common/response-data/ResData";
import { Branch } from "src/modules/branches/entities/branch.entity";
import * as bcrypt from 'bcrypt';
import { RoleEnum } from "src/common/enums/RoleEnum";
import { CreateHeadOfficeAdminDto } from "../head-office-admins/dto/create-head-office-admin.dto";
import { UpdateHeadOfficeAdminDto } from "./dto/update-admin.dto ";
import { HeadOfficeAdminLoginDto } from "./dto/login-dto";
import { LoginResponse } from "src/common/interfaces/LoginResponse";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
@Injectable()
export class HeadOfficeAdminService {
    constructor(@InjectRepository(User) private readonly userRepository: Repository<User>,
        @InjectRepository(Branch) private readonly branchRepository: Repository<Branch>,
        private jwtService: JwtService,
        private configService: ConfigService,
    ) { }

    async createHeadOfficeAdmin(dto: CreateHeadOfficeAdminDto): Promise<ResData<Partial<User>>> {
        const { email, password, phone, fullName, passportSeries } = dto;

        const isMain = await this.branchRepository.findOne({ where: { isMain: true } });
        if (!isMain) throw new NotFoundException('Head office not found!');

        const checkPassport = await this.userRepository.findOne({ where: { passportSeries: passportSeries?.trim() } })
        if (checkPassport) throw new NotFoundException('Passport series already exists!')

        const exists = await this.userRepository.findOne({ where: [{ email }, { phone }] });
        if (exists) throw new ConflictException('Email or phone already exists!');

        const hashedPassword = await bcrypt.hash(password, 10);

        const admin = this.userRepository.create({
            fullName,
            email,
            phone,
            passportSeries,
            password: hashedPassword,
            roleEnum: RoleEnum.ADMIN,
            branchId: isMain.id,
        });

        const savedHeadOfficeAdmin = await this.userRepository.save(admin);
        const { password: _, ...adminData } = savedHeadOfficeAdmin;

        return new ResData('Branch admin created!', 201, adminData);
    }

    async login(login: HeadOfficeAdminLoginDto): Promise<ResData<LoginResponse>> {
        const { emailOrPhone, password } = login;

        const user = await this.userRepository.findOne({ where: [{ email: emailOrPhone }, { phone: emailOrPhone }] });
        if (!user) {
            throw new NotFoundException('No head office admin found!');
        }

        if (user.roleEnum !== RoleEnum.ADMIN) {
            throw new ConflictException('Only a head office admin can log in here!');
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


        return new ResData('Head office admin Logged in successfully!', 200, {
            user: safeUser,
            accessToken,
            refreshToken,
        });
    }

    async findAllHeadOfficeAdmins(): Promise<ResData<Omit<User, 'password'>[]>> {
        const headOffice = await this.branchRepository.findOne({ where: { isMain: true } })
        if (!headOffice) throw new NotFoundException('Head office not found!');

        const allAdmins = await this.userRepository.find({
            where: {
                roleEnum: RoleEnum.ADMIN,
                branchId: headOffice.id,
            }
        });

        if (allAdmins.length === 0) {
            return new ResData('No head office admins found!', 200, [])
        }

        const safeAdmins = allAdmins.map(({ password, ...rest }) => rest);
        return new ResData('All head-office admins found!', 200, safeAdmins)
    }

    async findOne(id: string): Promise<ResData<Omit<User, 'password'>>> {

        const headOffice = await this.branchRepository.findOne({ where: { isMain: true } })
        if (!headOffice) throw new NotFoundException('Head office not found!')



        const admin = await this.userRepository.findOne({
            where: {
                id,
                roleEnum: RoleEnum.ADMIN,
                branchId: headOffice.id,
            }
        })
        if (!admin) {
            throw new NotFoundException('Head office admin not found!')
        }
        const { password, ...adminData } = admin;
        return new ResData('Head office admin has been found successfully!', 200, adminData)
    }


    async update(id: string, updateHeadOfficeAdminDto: UpdateHeadOfficeAdminDto): Promise<ResData<Partial<User>>> {

        const headOffice = await this.branchRepository.findOne({ where: { isMain: true, } })

        if (!headOffice) throw new NotFoundException('No head office admin found!')

        const admin = await this.userRepository.findOne({
            where: { id, roleEnum: RoleEnum.ADMIN, branchId: headOffice.id },
        });

        if (!admin) {
            throw new NotFoundException('No Head office admin found!');
        }
        const { fullName, phone, passportSeries } = updateHeadOfficeAdminDto
        Object.assign(admin, { fullName, phone, passportSeries });
        const savedAdmin = await this.userRepository.save(admin);
        const { password, ...safeAdmin } = savedAdmin;
        return new ResData('Head office admin has been updated successfully!', 200, safeAdmin);
    }


    async delete(id: string): Promise<ResData<null>> {

        const headOffice = await this.branchRepository.findOne({ where: { isMain: true } })

        if (!headOffice) throw new NotFoundException('Head office not found!');

        const admin = await this.userRepository.findOne({
            where: { id, roleEnum: RoleEnum.ADMIN, branchId: headOffice.id }
        })
        if (!admin) {
            throw new NotFoundException('No head office admin found!')
        }
        await this.userRepository.delete(id)
        return new ResData('Head office admin has been deleted successfully!', 200, null);
    }




}