import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "../entities/user.entity";
import { Repository } from "typeorm";
import { CreateAdminDto } from "./dto/create-admin.dto";
import { ResData } from "src/common/response-data/ResData";
import { Branch } from "src/modules/branches/entities/branch.entity";
import * as bcrypt from 'bcrypt';
import { RoleEnum } from "src/common/enums/RoleEnum";
import { UpdateAdminDto } from "./dto/update-admin.dto ";
import { AdminLoginDto } from "./dto/login-dto";
import { LoginResponse } from "src/common/interfaces/LoginResponse";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
@Injectable()
export class BranchAdminService {
    constructor(@InjectRepository(User) private readonly userRepository: Repository<User>,
        @InjectRepository(Branch) private readonly branchRepository: Repository<Branch>,
        private jwtService: JwtService,
        private configService: ConfigService,
    ) { }

    async createBranchAdmin(dto: CreateAdminDto): Promise<ResData<Partial<User>>> {
        const { email, password, phone, fullName, branchId, passportSeries } = dto;

        const checkPassport = await this.userRepository.findOne({ where: { passportSeries: passportSeries?.trim() } })
        if (checkPassport) throw new ConflictException('Passport series already exists!')

        const branch = await this.branchRepository.findOne({ where: { id: branchId } });
        if (!branch) throw new NotFoundException('Branch not found!');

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
            branchId: branch.id,
        });

        const savedAdmin = await this.userRepository.save(admin);
        const { password: _, ...adminData } = savedAdmin;

        return new ResData('Branch admin has been created!', 201, adminData);
    }

    ///////////////////////////////////////////////////////

    async loginBranchAdmin(login: AdminLoginDto): Promise<ResData<LoginResponse>> {
        const { emailOrPhone, password } = login;
 
        const user = await this.userRepository.findOne({ where: [{ email: emailOrPhone }, { phone: emailOrPhone }] });
        if (!user) {
            throw new NotFoundException('No branch Admin found!');
        }

        if (user.roleEnum !== RoleEnum.ADMIN) {
            throw new ConflictException('Only branch admin can log in here!');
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
    

        return new ResData('Branch admin Logged in successfully!', 200, {
            user: safeUser,
            accessToken,
            refreshToken,
        });
    }

    ///////////////////////////////////////////////////////



    async findAll(branchId: string): Promise<ResData<Omit<User, 'password'>[]>> {
        const allAdmins = await this.userRepository.find(
            {
                where: {
                    roleEnum: RoleEnum.ADMIN,
                    branchId: branchId,

                },
            })

        if (allAdmins.length === 0) {
            return new ResData('No admin found!', 200, [])
        }

        const safeAdmins = allAdmins.map(({ password, ...rest }) => rest);
        return new ResData('All admins have been found successfully!', 200, safeAdmins)
    }



    async findOne(id: string): Promise<ResData<Partial<User>>> {
        const admin = await this.userRepository.findOne({ where: { id, roleEnum: RoleEnum.ADMIN } })
        if (!admin) {
            throw new NotFoundException('No admin found!')
        }
        const { password, ...adminData } = admin;
        return new ResData('Admin has been found successfully!', 200, adminData)
    }


    async update(id: string, updateAdminDto: UpdateAdminDto): Promise<ResData<Partial<User>>> {

        const admin = await this.userRepository.findOne({
            where: { id, roleEnum: RoleEnum.ADMIN },
        });


        if (!admin) {
            throw new NotFoundException('No admin found!');
        }
        const { fullName, phone, passportSeries } = updateAdminDto

        const existing = await this.userRepository.findOne({
            where: { passportSeries: passportSeries?.trim() },
        });

        // Allow update only if it's the same user or no conflict
        if (existing && existing.id !== id) {
            throw new ConflictException('Passport series already exists!');
        }
        Object.assign(admin, { fullName, phone, passportSeries });


        const savedAdmin = await this.userRepository.save(admin);
        const { password, ...safeAdmin } = savedAdmin;
        return new ResData('Admin has been updated successfully!', 200, safeAdmin);
    }


    async delete(id: string): Promise<ResData<null>> {
        const admin = await this.userRepository.findOne({
            where: { id, roleEnum: RoleEnum.ADMIN }
        })
        if (!admin) {
            throw new NotFoundException('No admin found!')
        }
        await this.userRepository.delete(id)
        return new ResData('Admin has been deleted successfully!', 200, null);
    }




}