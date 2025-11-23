import { BaseEntity } from "src/common/entities/BaseEntity";
import { Group } from "src/modules/groups/entities/group.entity";
import { User } from "src/modules/users/entities/user.entity";
import { Column, Entity, JoinColumn, ManyToOne } from "typeorm";

@Entity({ name: 'group_students' })
export class GroupStudent extends BaseEntity {


    @ManyToOne(() => Group, (group) => group.groupStudents)
    @JoinColumn({ name: 'group_id' })
    group: Group;

    @ManyToOne(() => User, (user) => user.groupStudents, { onDelete: 'SET NULL' })
    @JoinColumn({ name: "student_id" })
    user: User;

    @Column({ name: 'joined_at', type: 'date', nullable: false, default: () => 'CURRENT_TIMESTAMP' })
    joinedAt: Date;


}
