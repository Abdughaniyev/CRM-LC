import { Controller, Get, Post, Body, Patch, Param, Delete, Query, ParseUUIDPipe, UseGuards, Req } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { RoleEnum } from 'src/common/enums/RoleEnum';
import { Roles } from 'src/common/decorators/roles.decorator';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { JwtUser } from 'src/common/interfaces/jwtUser';

@ApiTags('Attendance')
// @ApiBearerAuth('access-token')
// @UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) { }

  @Post()
  // @Roles(RoleEnum.TEACHER)
  @ApiOperation({ summary: 'Create a new attendance record' })
  create(@Body() createAttendanceDto: CreateAttendanceDto) {
    return this.attendanceService.create(createAttendanceDto);
  }


  // Get all attendances (supports filters: groupId, studentId, and date)
  @Get()
  // @Roles(RoleEnum.ADMIN, RoleEnum.STUDENT, RoleEnum.TEACHER)
  @ApiOperation({ summary: 'Get all attendance records (filterable by group, student, or date)' })
  findAll(
    @Req() req: JwtUser,
    @Query('groupId') groupId?: string,
    @Query('studentId') studentId?: string,
    @Query('date') date?: Date,
  ) {
    return this.attendanceService.findAll({ groupId, studentId, date }, req);
  }

  @Get(':id')
  // @Roles(RoleEnum.ADMIN, RoleEnum.STUDENT, RoleEnum.TEACHER)
  @ApiOperation({ summary: 'Get attendance record by ID' })
  findOne(@Param('id', new ParseUUIDPipe()) id: string, @Req() req: JwtUser) {
    return this.attendanceService.findOne(id, req);
  }


  @Patch(':id')
  // @Roles(RoleEnum.TEACHER)
  @ApiOperation({ summary: 'Update an attendance record by ID' })
  update(@Param('id') id: string, @Body() updateAttendanceDto: UpdateAttendanceDto) {
    return this.attendanceService.update(id, updateAttendanceDto);
  }

  @Delete(':id')
  // @Roles(RoleEnum.ADMIN, RoleEnum.TEACHER)
  @ApiOperation({ summary: 'Delete an attendance record by ID' })
  remove(@Param('id') id: string) {
    return this.attendanceService.remove(id);
  }
}
