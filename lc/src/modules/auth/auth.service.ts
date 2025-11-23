import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { LoginDto } from './dto/login-dto';
import { RegisterDto } from './dto/register-dto';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';
import { ResData } from 'src/common/response-data/ResData';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { LoginResponse } from 'src/common/interfaces/LoginResponse';
import { InjectRepository } from '@nestjs/typeorm';
import { RoleEnum } from 'src/common/enums/RoleEnum';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private configService: ConfigService,
    @InjectRepository(User) private readonly authRepository: Repository<User>,
  ) { }


  async register(registerDto: RegisterDto): Promise<ResData<Partial<User>>> {
    const { email, password, phone, passportSeries } = registerDto;

    const checkPassport = await this.authRepository.findOne({ where: { passportSeries: passportSeries?.trim() } })
    if (checkPassport) throw new NotFoundException('Passport series already exists!')

    const superAdminExists = await this.authRepository.findOne({
      where: { roleEnum: RoleEnum.SUPER_ADMIN },
    });

    if (superAdminExists) { 
      throw new ConflictException('Super Admin already exists!');
    }

    const existingUser = await this.authRepository.findOne({ where: [{ email }, { phone }] });
    if (existingUser) {
      throw new ConflictException('Email or phone already exists!');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = this.authRepository.create({
      fullName: registerDto.fullName,
      email,
      phone,
      passportSeries,
      password: hashedPassword,
      roleEnum: RoleEnum.SUPER_ADMIN,

    });

    const savedUser = await this.authRepository.save(user);
    const { password: _password, ...userWithoutPassword } = savedUser;

    return new ResData('Super-admin signed up successfully!', 201, userWithoutPassword);
  }

  async login(login: LoginDto): Promise<ResData<LoginResponse>> {
    const { emailOrPhone, password } = login;

    const user = await this.authRepository.findOne({ where: [{ email: emailOrPhone }, { phone: emailOrPhone }] });
    if (!user) {
      throw new NotFoundException('No Admin found!');
    }

    if (user.roleEnum !== RoleEnum.SUPER_ADMIN) {
      throw new ConflictException('Only super admin can log in here!');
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

    return new ResData('Super-admin Logged in successfully!', 200, {
      user: safeUser,
      accessToken,
      refreshToken,
    });
  }
}
