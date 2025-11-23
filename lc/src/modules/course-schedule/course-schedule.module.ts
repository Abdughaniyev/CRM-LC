import { Module } from '@nestjs/common';
import { CourseScheduleService } from './course-schedule.service';
import { CourseScheduleController } from './course-schedule.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Course } from '../courses/entities/course.entity';
import { CourseSchedule } from './entities/course-schedule.entity';
import { Room } from '../rooms/entities/room.entity';
import { Group } from '../groups/entities/group.entity';
import { User } from '../users/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([
    CourseSchedule,
    Room,
    Group,
    User,
    Course,
  ])],
  controllers: [CourseScheduleController],
  providers: [CourseScheduleService],
})
export class CourseScheduleModule { }
