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
import { CreateUserDto } from '../dto/create-user.dto';
import { StudentsService } from './student.service';
import { UpdateUserDto } from '../dto/update-user.dto';
import { CreateStudentDto } from './dto/create-student.dto';
import { StudentLoginDto } from './dto/student-login.dto';

@ApiTags('Students')
@Controller('students')
export class StudentsController {
    constructor(private readonly studentsService: StudentsService) { }


    @Post('create-student')
    // @ApiBearerAuth('access-token')
    // @UseGuards(AuthGuard('jwt'), RolesGuard)
    // @Roles(RoleEnum.TEACHER)
    create(@Body() createStudentDto: CreateStudentDto) {
        return this.studentsService.create(createStudentDto);
    }

    @Post('login-student')
    login(@Body() login: StudentLoginDto) {
        return this.studentsService.login(login);
    }

    @Get('all-students/:teacherId')
    // @ApiBearerAuth('access-token')
    // @UseGuards(AuthGuard('jwt'), RolesGuard)
    // @Roles(RoleEnum.TEACHER)
    findAll(@Param('teacherId') teacherId: string) {
        return this.studentsService.findAll(teacherId);
    }


    @Get(':id')
    // @ApiBearerAuth('access-token')
    // @UseGuards(AuthGuard('jwt'), RolesGuard)
    // @Roles(RoleEnum.TEACHER)
    findOne(@Param('id') id: string) {
        return this.studentsService.findOne(id);
    }


    @Patch(':id')
    // @ApiBearerAuth('access-token')
    // @UseGuards(AuthGuard('jwt'), RolesGuard)
    // @Roles(RoleEnum.TEACHER)
    update(
        @Param('id') id: string,
        @Body() updateUserDto: UpdateUserDto,
    ) {
        return this.studentsService.update(id, updateUserDto);
    }


    @Delete(':id')
    // @ApiBearerAuth('access-token')
    // @UseGuards(AuthGuard('jwt'), RolesGuard)
    // @Roles(RoleEnum.TEACHER)
    remove(@Param('id') id: string) {
        return this.studentsService.remove(id);
    }
}
