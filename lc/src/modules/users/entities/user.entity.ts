import { Exclude } from "class-transformer";
import { BaseEntity } from "src/common/entities/BaseEntity";
import { RoleEnum } from "src/common/enums/RoleEnum";
import { Attendance } from "src/modules/attendance/entities/attendance.entity";
import { Branch } from "src/modules/branches/entities/branch.entity";
import { Course } from "src/modules/courses/entities/course.entity";
import { Grade } from "src/modules/grades/entities/grade.entity";
import { GroupStudent } from "src/modules/group_students/entities/group_student.entity";
import { Group } from "src/modules/groups/entities/group.entity";
import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany } from "typeorm";

@Entity('users')
export class User extends BaseEntity {
  @Column({ name: 'full_name', type: 'varchar', nullable: false })
  fullName: string;

  @Column({ name: 'passport_series', type: 'varchar', nullable: true, unique: true })
  passportSeries: string;

  @Index()
  @Column({ name: 'email', type: 'varchar', unique: true, nullable: false })
  email: string;

  @Column({ name: 'password', type: 'varchar', nullable: false })
  @Exclude()
  password: string;

  @Column({ name: 'phone', type: 'varchar', nullable: false, unique: true })
  phone: string;

  @Column({ name: 'user_role', type: 'enum', enum: RoleEnum, nullable: false })
  roleEnum: RoleEnum;

  @Column({ name: 'branch_id', type: 'uuid', nullable: true })
  branchId: string;

  // ---------- Relations ---------- //

  // A teacher can have many groups
  @OneToMany(() => Group, group => group.teacher)
  groups: Group[];

  // A user (admin) can create many branches
  @OneToMany(() => Branch, branch => branch.createdBy)
  branches: Branch[];

  // Teacher-Student self-relation
  @OneToMany(() => User, student => student.teacher)
  students: User[];

  @ManyToOne(() => User, teacher => teacher.students, { nullable: true })
  @JoinColumn({ name: 'teacher_id' })
  teacher: User;

  @Column({ name: 'teacher_id', nullable: true })
  teacherId: string;

  // Courses taught by a teacher
  @OneToMany(() => Course, (course) => course.teacher)
  courses: Course[];

  // User's membership in groups (many-to-many via GroupStudent)
  @OneToMany(() => GroupStudent, (groupStudent) => groupStudent.user)
  groupStudents: GroupStudent[];

  // User's grades
  @OneToMany(() => Grade, (grade) => grade.student)
  grades: Grade[];

  // User's attendance (as student)
  @OneToMany(() => Attendance, (attendance) => attendance.student)
  attendances: Attendance[];
}
