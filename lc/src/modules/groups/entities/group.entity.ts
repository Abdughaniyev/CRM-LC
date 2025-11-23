import { BaseEntity } from "src/common/entities/BaseEntity";
import { Attendance } from "src/modules/attendance/entities/attendance.entity";
import { Branch } from "src/modules/branches/entities/branch.entity";
import { Course } from "src/modules/courses/entities/course.entity";
import { Grade } from "src/modules/grades/entities/grade.entity";
import { GroupStudent } from "src/modules/group_students/entities/group_student.entity";
import { User } from "src/modules/users/entities/user.entity";
import { Column, Entity, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToMany } from "typeorm";

@Entity('groups')
export class Group extends BaseEntity {
  @Column({ name: 'group_name', type: 'varchar', nullable: false })
  name: string;

  @Column({ name: 'start_date', type: 'date', nullable: true })
  startDate: Date;

  @Column({ name: 'end_date', type: 'date', nullable: true })
  endDate: Date;

  @Column({ name: 'status', type: 'varchar', default: 'ACTIVE' })
  status: string;

  @ManyToOne(() => User, user => user.groups)
  @JoinColumn({ name: 'teacher_id' })
  teacher: User;

  @ManyToOne(() => Course, course => course.groups)
  @JoinColumn({ name: 'course_id' })
  course: Course;

  @ManyToOne(() => Branch, branch => branch.groups)
  @JoinColumn({ name: 'branch_id' })
  branch: Branch;


  @OneToMany(() => GroupStudent, (groupStudent) => groupStudent.group)
  groupStudents: GroupStudent[];

  @OneToMany(() => Attendance, (attendance) => attendance.group)
  groupAttendances: Attendance[];


  @OneToMany(() => Grade, (grade) => grade.group)
  grades: Grade[];
}
