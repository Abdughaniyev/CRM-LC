import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Branch } from '../branches/entities/branch.entity';
import { TeachersController } from './teachers/teacher.controller';
import { StudentsController } from './students/student.controller';
import { TeachersService } from './teachers/teacher.service';
import { StudentsService } from './students/student.service';
import { BranchAdminController } from './admins/admin.controller';
import { BranchAdminService } from './admins/admin.service';
import { HeadOfficeAdminController } from './head-office-admins/head-office.admins.controller';
import { HeadOfficeAdminService } from './head-office-admins/head-office.admins.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Module({
  imports: [TypeOrmModule.forFeature([User, Branch])],

  controllers: [
    UsersController,
    TeachersController,
    StudentsController,
    BranchAdminController,
    HeadOfficeAdminController,
  ],
  providers: [UsersService,
    TeachersService,
    StudentsService,
    BranchAdminService,
    HeadOfficeAdminService,
    JwtService,
    ConfigService,
  ],
})
export class UsersModule { }
