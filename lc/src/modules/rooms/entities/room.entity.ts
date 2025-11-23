import { BaseEntity } from "src/common/entities/BaseEntity";
import { CourseSchedule } from "src/modules/course-schedule/entities/course-schedule.entity";
import { Column, Entity, OneToMany } from "typeorm";


@Entity()
export class Room extends BaseEntity {

    @Column({ name: 'room_name', type: 'varchar', nullable: false })
    name: string;

    @OneToMany(() => CourseSchedule, (schedule) => schedule.room)
    schedules: CourseSchedule[];

    
}
