import { Controller, Post, Body, Get, Param, Delete, Patch, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { BranchAdminService } from './admin.service';

import { UpdateUserDto } from '../dto/update-user.dto';
import { Roles } from 'src/common/decorators/roles.decorator';
import { AuthGuard } from '@nestjs/passport';
import { RoleEnum } from 'src/common/enums/RoleEnum';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { CreateAdminDto } from './dto/create-admin.dto';
import { AdminLoginDto } from './dto/login-dto';

@ApiTags('Branch admins')
@Controller('branch-admins')
export class BranchAdminController {
  constructor(private readonly adminService: BranchAdminService) { }

  // Create a branch admin
  // @Roles(RoleEnum.SUPER_ADMIN)
  // @ApiBearerAuth('access-token')
  // @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Post('create-branch-admin')
  createBranchAdmin(@Body() dto: CreateAdminDto) {
    return this.adminService.createBranchAdmin(dto);
  }

  // Only admin can login, not the super-admin!
  @Post('login-branch-admin')
  loginBranchAdmin(@Body() dto: AdminLoginDto) {
    return this.adminService.loginBranchAdmin(dto);
  }


  // Get all branch admins

  // @Roles(RoleEnum.SUPER_ADMIN)
  // @ApiBearerAuth('access-token')
  // @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Get('all-admins/:branchId')
  findAll(@Param('branchId') branchId: string) {
    // finds all admins according to their branch by sending branch uuid
    return this.adminService.findAll(branchId);
  }

  // @Roles(RoleEnum.SUPER_ADMIN)
  // @ApiBearerAuth('access-token')
  // @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Get('all-head-office-admins/:branchId')
  findAllHeadOfficeAdmins(@Param('branchId') branchId: string) {
    // finds all admins according to their branch by sending branch uuid
    return this.adminService.findAll(branchId);
  }

  // Get one branch admin by ID

  // @Roles(RoleEnum.SUPER_ADMIN)
  // @ApiBearerAuth('access-token')
  // @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.adminService.findOne(id);
  }

  // Updating branch admin

  // @Roles(RoleEnum.SUPER_ADMIN)
  // @ApiBearerAuth('access-token')
  // @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.adminService.update(id, dto);
  }

  // Delete branch admin

  // @Roles(RoleEnum.SUPER_ADMIN)
  // @ApiBearerAuth('access-token')
  // @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.adminService.delete(id);
  }
}
