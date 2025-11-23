import { PartialType } from '@nestjs/swagger';
import { CreateCoursesScheduleDto } from './create-course-schedule.dto';
 
export class UpdateCourseScheduleDto extends PartialType(CreateCoursesScheduleDto) {}
