import { Module } from '@nestjs/common';
import { RoomsService } from './rooms.service';
import { RoomsController } from './rooms.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Room } from './entities/room.entity';
import { CourseSchedule } from '../course-schedule/entities/course-schedule.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Room, CourseSchedule])],
  controllers: [RoomsController],
  providers: [RoomsService],
})
export class RoomsModule { }
