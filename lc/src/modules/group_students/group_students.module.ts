import { Module } from '@nestjs/common';
import { GroupStudentsService } from './group_students.service';
import { GroupStudentsController } from './group_students.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GroupStudent } from './entities/group_student.entity';

@Module({
  imports: [TypeOrmModule.forFeature([GroupStudent])],
  controllers: [GroupStudentsController],
  providers: [GroupStudentsService],
})
export class GroupStudentsModule { }
