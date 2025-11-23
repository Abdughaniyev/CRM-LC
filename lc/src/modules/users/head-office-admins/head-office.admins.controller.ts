import { Controller, Post, Body, Get, Param, Delete, Patch, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';

import { Roles } from 'src/common/decorators/roles.decorator';
import { AuthGuard } from '@nestjs/passport';
import { RoleEnum } from 'src/common/enums/RoleEnum';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { CreateHeadOfficeAdminDto } from '../head-office-admins/dto/create-head-office-admin.dto';
import { UpdateHeadOfficeAdminDto } from './dto/update-admin.dto ';
import { HeadOfficeAdminService } from './head-office.admins.service';
import { HeadOfficeAdminLoginDto } from './dto/login-dto';

@ApiTags('Head office Admins')
@Controller('head-admins')
export class HeadOfficeAdminController {
    constructor(private readonly headAdminService: HeadOfficeAdminService) { }

    // @ApiBearerAuth('access-token')
    // @UseGuards(AuthGuard('jwt'), RolesGuard)
    // @Roles(RoleEnum.SUPER_ADMIN)
    @Post('create-head-office-admin')
    createHeadOfficeAdmin(@Body() dto: CreateHeadOfficeAdminDto) {
        return this.headAdminService.createHeadOfficeAdmin(dto);
    }
    @Post('login-head-office-admin')
    login(@Body() dto: HeadOfficeAdminLoginDto) {
        return this.headAdminService.login(dto);
    }


    @Get('all-head-office-admins')
    // @ApiBearerAuth('access-token')
    // @UseGuards(AuthGuard('jwt'), RolesGuard)
    // @Roles(RoleEnum.SUPER_ADMIN)
    findAllHeadOfficeAdmins() {
        return this.headAdminService.findAllHeadOfficeAdmins();
    }

    // Get one head-office admin by ID
    @Get(':id')
    // @ApiBearerAuth('access-token')
    // @UseGuards(AuthGuard('jwt'), RolesGuard)
    // @Roles(RoleEnum.SUPER_ADMIN)
    findOne(@Param('id') id: string) {
        return this.headAdminService.findOne(id);
    }

    // Updating head-office admin
    @Patch(':id')
    // @ApiBearerAuth('access-token')
    // @UseGuards(AuthGuard('jwt'), RolesGuard)
    // @Roles(RoleEnum.SUPER_ADMIN)
    update(@Param('id') id: string, @Body() dto: UpdateHeadOfficeAdminDto) {
        return this.headAdminService.update(id, dto);
    }

    // Deletehead-office admin
    @Delete(':id')
    // @ApiBearerAuth('access-token')
    // @UseGuards(AuthGuard('jwt'), RolesGuard)
    // @Roles(RoleEnum.SUPER_ADMIN)
    delete(@Param('id') id: string) {
        return this.headAdminService.delete(id);
    }
}
