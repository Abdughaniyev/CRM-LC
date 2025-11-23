import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { DatabaseModule } from './modules/database/database.module';
import { BranchesModule } from './modules/branches/branches.module';
import { CoursesModule } from './modules/courses/courses.module';
import { GroupsModule } from './modules/groups/groups.module';
import { RoomsModule } from './modules/rooms/rooms.module';
import { CourseScheduleModule } from './modules/course-schedule/course-schedule.module';
import { GroupStudentsModule } from './modules/group_students/group_students.module';
import { GradesModule } from './modules/grades/grades.module';
import { AttendanceModule } from './modules/attendance/attendance.module';

@Module({
  imports: [
    DatabaseModule,
    AuthModule,
    UsersModule,
    BranchesModule,
    CoursesModule,
    GroupsModule,
    CourseScheduleModule,
    RoomsModule,
    GroupStudentsModule,
    GradesModule,
    AttendanceModule,
  ],
})
export class AppModule { }
