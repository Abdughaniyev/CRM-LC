import {
    Entity,
    Column,
    ManyToOne,
} from 'typeorm';
import { Course } from 'src/modules/courses/entities/course.entity';
import { Group } from 'src/modules/groups/entities/group.entity';
import { User } from 'src/modules/users/entities/user.entity';
import { WeekDay } from 'src/common/enums/Weekday.enum';
import { Room } from 'src/modules/rooms/entities/room.entity';
import { BaseEntity } from 'src/common/entities/BaseEntity';


@Entity()
export class CourseSchedule extends BaseEntity {


    @Column({ type: 'enum', enum: WeekDay })
    dayOfWeek: WeekDay; // Which day this class happens

    @Column({ type: 'time' })
    startTime: string; // e.g., '09:00'

    @Column({ type: 'time' })
    endTime: string; // e.g., '10:30'

    @ManyToOne(() => Group, { nullable: false })
    group: Group;

    @ManyToOne(() => Course, { nullable: false })
    course: Course;

    @ManyToOne(() => User, { nullable: false })
    teacher: User;

    // @ManyToOne(() => Room, { nullable: true, onDelete: 'SET NULL' })
    // room: Room;

    @ManyToOne(() => User)
    createdBy: User;

    @ManyToOne(() => Room, (room) => room.schedules, { nullable: true, onDelete: 'SET NULL' })
    room: Room;


    @Column({ default: true })
    isActive: boolean; // Can be used to cancel a class without deleting


}
