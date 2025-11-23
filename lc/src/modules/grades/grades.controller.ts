import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { GradesService } from './grades.service';
import { CreateGradeDto } from './dto/create-grade.dto';
import { UpdateGradeDto } from './dto/update-grade.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Roles } from 'src/common/decorators/roles.decorator';
import { RoleEnum } from 'src/common/enums/RoleEnum';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { User } from '../users/entities/user.entity';
import { JwtUser } from 'src/common/interfaces/jwtUser';
import { AuthRequest } from 'src/common/interfaces/authRequest ';

@ApiTags('Grades')
// @ApiBearerAuth('access-token')
// @UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('grades')
export class GradesController {
  constructor(private readonly gradesService: GradesService) { }

  // @Roles(RoleEnum.TEACHER)
  @Post()
  create(@Body() createGradeDto: CreateGradeDto) {
    return this.gradesService.create(createGradeDto);
  }

  @Get(':id/student-grades')
  // @Roles(RoleEnum.TEACHER, RoleEnum.ADMIN, RoleEnum.STUDENT)
  findOneStudentGrades(@Param('id') studentId: string, @Req() req: AuthRequest) {
    const requester = req.user
    return this.gradesService.findOneStudentGrades(studentId, requester);
  }
  @Get()
  // @Roles(RoleEnum.TEACHER, RoleEnum.ADMIN)
  findAll() {
    return this.gradesService.findAll();
  }

  @Get(':id')
  // @Roles(RoleEnum.TEACHER, RoleEnum.ADMIN)
  findOne(@Param('id') id: string) {
    return this.gradesService.findOne(id);
  }

  @Patch(':id')
  // @Roles(RoleEnum.TEACHER)
  update(@Param('id') id: string, @Body() updateGradeDto: UpdateGradeDto) {
    return this.gradesService.update(id, updateGradeDto);
  }

  @Delete(':id')
  // @Roles(RoleEnum.TEACHER)
  remove(@Param('id') id: string) {
    return this.gradesService.remove(id);
  }
}
