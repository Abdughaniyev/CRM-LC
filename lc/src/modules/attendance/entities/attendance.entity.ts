import { BaseEntity } from "src/common/entities/BaseEntity";
import { AttendanceEnum } from "src/common/enums/AttendanceEnum";
import { Group } from "src/modules/groups/entities/group.entity";
import { User } from "src/modules/users/entities/user.entity";
import { Column, Entity, JoinColumn, ManyToOne } from "typeorm";

@Entity('attendance')
export class Attendance extends BaseEntity {

    @Column({ name: 'date', type: 'date', default: () => 'CURRENT_DATE' })
    date?: Date;

    @Column({ name: 'status', type: 'enum', enum: AttendanceEnum, nullable: false })
    status: AttendanceEnum;

    @ManyToOne(() => Group, (group) => group.groupAttendances, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'group_id' })
    group: Group;


    @ManyToOne(() => User, (user) => user.attendances, { nullable: true, onDelete: 'SET NULL' })
    @JoinColumn({ name: 'student_id' })
    student: User;

}
