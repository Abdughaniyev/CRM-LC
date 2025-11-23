 import { BaseEntity } from "src/common/entities/BaseEntity";
import { Group } from "src/modules/groups/entities/group.entity";
import { User } from "src/modules/users/entities/user.entity";
import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from "typeorm";

@Entity('courses')
export class Course extends BaseEntity {
  @Column({ name: 'course_name', type: 'varchar', nullable: false })
  courseName: string;

  @Column({ name: 'description', type: 'text', nullable: true })
  description?: string;

  @Column({ name: 'price', type: 'decimal', precision: 10, scale: 2, nullable: false })
  price: number;

  @Column({ name: 'duration_months', type: 'int', nullable: false })
  durationMonths: number;


  @Column({ name: 'deleted_at', type: 'timestamp', nullable: true })
  deletedAt: Date;

  @OneToMany(() => Group, group => group.course)
  groups: Group[];


  @ManyToOne(() => User, (user) => user.courses)
  @JoinColumn({ name: 'teacherId' })
  teacher: User;

  @Column({ name: 'course_teacher_id', type: 'uuid',  nullable: false })
  teacherId: string;


}
