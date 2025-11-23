import { BaseEntity } from "src/common/entities/BaseEntity";
import { Group } from "src/modules/groups/entities/group.entity";
import { User } from "src/modules/users/entities/user.entity";
import { Column, Entity, ManyToOne, JoinColumn } from "typeorm";

@Entity()
export class Grade extends BaseEntity {
    @Column({ name: 'score', type: 'decimal', precision: 4, scale: 2, nullable: false })
    score: number;

    @Column({ name: 'date_assigned', type: 'date', nullable: false, default: () => 'CURRENT_DATE' })
    dateAssigned?: Date;

    @Column({ name: 'note', type: 'text', nullable: true })
    note?: string;

    @ManyToOne(() => Group, (group) => group.grades, { onDelete: 'SET NULL' })
    @JoinColumn({ name: 'group_id' })
    group: Group;

    @ManyToOne(() => User, (user) => user.grades, { onDelete: 'CASCADE', nullable: false })
    @JoinColumn({ name: 'student_id' })
    student: User;
}
