import { BaseEntity } from "src/common/entities/BaseEntity";
import { User } from "src/modules/users/entities/user.entity";
import { Group } from "src/modules/groups/entities/group.entity";
import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from "typeorm";

@Entity('branch')
export class Branch extends BaseEntity {
    @Column({ name: 'branch_name', type: 'varchar', nullable: false })
    name: string;

    @Column({ name: 'city', type: 'varchar', nullable: false })
    city: string;

    @Column({ name: 'address', type: 'text', nullable: false })
    address: string;

    @Column({ name: 'phone', type: 'varchar', nullable: false })
    phone: string;
    
    @Column({ name: 'is_main', type: 'boolean', default: false })
    isMain: boolean;

    @ManyToOne(() => User, user => user.branches)
    @JoinColumn({ name: 'created_by' })
    createdBy: User;

    @OneToMany(() => Group, group => group.branch)
    groups: Group[];
}
