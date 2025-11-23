import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Patch,
  Delete,
  UseGuards,
} from '@nestjs/common';

import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { RoleEnum } from 'src/common/enums/RoleEnum';
import { TeachersService } from './teacher.service';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { UpdateTeacherDto } from './dto/update-teacher.dto ';
import { TeacherLoginDto } from './dto/teacher-login.dto';

@ApiTags('Teachers')
@Controller('teachers')
export class TeachersController {
  constructor(private readonly teachersService: TeachersService) { }


  @Post('teacher-register')
  // @ApiBearerAuth('access-token')
  // @UseGuards(AuthGuard('jwt'), RolesGuard)
  // @Roles(RoleEnum.ADMIN)
  create(@Body() createTeacherDto: CreateTeacherDto) {
    return this.teachersService.create(createTeacherDto);
  }

  @Post('teacher-login')
  login(@Body() teacherLoginDto: TeacherLoginDto) {
    return this.teachersService.login(teacherLoginDto);
  }


  // The branchId in the URL is used to return only the teachers from that branch.
  // Get all teachers that belong to a specific branch.
  @Get('all-teachers/:branchId')
  // @ApiBearerAuth('access-token')
  // @UseGuards(AuthGuard('jwt'), RolesGuard)
  // @Roles(RoleEnum.ADMIN)
  findAll(@Param('branchId') branchId: string) {
    return this.teachersService.findAll(branchId);
  }


  @Get(':id')
  // @ApiBearerAuth('access-token')
  // @UseGuards(AuthGuard('jwt'), RolesGuard)
  // @Roles(RoleEnum.ADMIN)
  findOne(@Param('id') id: string) {
    return this.teachersService.findOne(id);
  }

  @Patch(':id')
  // @ApiBearerAuth('access-token')
  // @UseGuards(AuthGuard('jwt'), RolesGuard)
  // @Roles(RoleEnum.ADMIN)
  update(@Param('id') id: string, @Body() updateTeacherDto: UpdateTeacherDto,) {
    return this.teachersService.update(id, updateTeacherDto);
  }

  @Delete(':id')
  // @ApiBearerAuth('access-token')
  // @UseGuards(AuthGuard('jwt'), RolesGuard)
  // @Roles(RoleEnum.ADMIN)
  remove(@Param('id') id: string) {
    return this.teachersService.remove(id);
  }
}
