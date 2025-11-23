import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query, Req, BadRequestException } from '@nestjs/common';
import { CourseScheduleService } from './course-schedule.service';
import { UpdateCourseScheduleDto } from './dto/update-course-schedule.dto';
import { CreateCoursesScheduleDto } from './dto/create-course-schedule.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { RoleEnum } from 'src/common/enums/RoleEnum';
import { Roles } from 'src/common/decorators/roles.decorator';
import { JwtUser } from 'src/common/interfaces/jwtUser';
import { WeekDay } from 'src/common/enums/Weekday.enum';

@ApiTags('Course Schedule')
// @ApiBearerAuth('access-token')
// @UseGuards(AuthGuard('jwt'), RolesGuard)
// @Roles(RoleEnum.ADMIN)
@Controller('course-schedule')
export class CourseScheduleController {
  constructor(private readonly courseScheduleService: CourseScheduleService) { }

  @Post('create-schedule')
  create(@Body() createCourseScheduleDto: CreateCoursesScheduleDto, @Req() req: Request & { user: JwtUser },) {
    return this.courseScheduleService.create(createCourseScheduleDto, req.user);
  }

  @Get()
  findAll(@Query('groupId') groupId?: string) {
    return this.courseScheduleService.findAll(groupId);
  }


  @Get('free-rooms')
  getFreeRooms(
    @Query('day') day: WeekDay, // Enum: MONDAY, TUESDAY, etc.
    @Query('startTime') startTime: string, // e.g. "10:00"
    @Query('endTime') endTime: string, // e.g. "14:00"
  ) {
    return this.courseScheduleService.getAllFreeRooms(day, startTime, endTime);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.courseScheduleService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCourseScheduleDto: UpdateCourseScheduleDto) {
    return this.courseScheduleService.update(id, updateCourseScheduleDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.courseScheduleService.remove(id);
  }
}
