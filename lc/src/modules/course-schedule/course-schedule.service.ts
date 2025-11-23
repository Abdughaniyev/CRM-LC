import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCoursesScheduleDto } from './dto/create-course-schedule.dto';
import { UpdateCourseScheduleDto } from './dto/update-course-schedule.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { In, LessThan, MoreThan, Not, Repository } from 'typeorm';
import { CourseSchedule } from './entities/course-schedule.entity';
import { Room } from '../rooms/entities/room.entity';
import { ResData } from 'src/common/response-data/ResData';
import { User } from '../users/entities/user.entity';
import { Group } from '../groups/entities/group.entity';
import { Course } from '../courses/entities/course.entity';
import { JwtUser } from 'src/common/interfaces/jwtUser';
import { WeekDay } from 'src/common/enums/Weekday.enum';

@Injectable()
export class CourseScheduleService {
  constructor(
    @InjectRepository(CourseSchedule) private readonly courseScheduleRepository: Repository<CourseSchedule>,
    @InjectRepository(Room) private readonly roomRepository: Repository<Room>,
    @InjectRepository(Group) private readonly groupRepository: Repository<Group>,
    @InjectRepository(User) private readonly userRepository: Repository<User>,
    @InjectRepository(Course) private readonly courseRepository: Repository<Course>,
  ) { }

  async create(dto: CreateCoursesScheduleDto, creator: JwtUser): Promise<ResData<CourseSchedule[]>> {
    const course = await this.courseRepository.findOne({ where: { id: dto.courseId } });
    const group = await this.groupRepository.findOne({ where: { id: dto.groupId } });
    const teacher = await this.userRepository.findOne({ where: { id: dto.teacherId } });
    const room = await this.roomRepository.findOne({ where: { id: dto.roomId } });
    const fullUser = await this.userRepository.findOne({ where: { id: creator.id } });

    if (!course || !group || !teacher || !room || !fullUser) {
      throw new NotFoundException('Some related entity not found!');
    }

    const createdSchedules: CourseSchedule[] = [];

    for (const day of dto.dayOfWeek) {
      const conflict = await this.courseScheduleRepository.findOne({
        where: [
          {
            dayOfWeek: day,
            room: { id: dto.roomId },
            startTime: LessThan(dto.endTime),
            endTime: MoreThan(dto.startTime),
          },
          {
            dayOfWeek: day,
            teacher: { id: dto.teacherId },
            startTime: LessThan(dto.endTime),
            endTime: MoreThan(dto.startTime),
          },
        ],
        relations: ['room', 'teacher'],
      });

      if (conflict) {
        throw new ConflictException(`Conflict on ${day}: room or teacher is busy.`);
      }

      const schedule = this.courseScheduleRepository.create({
        dayOfWeek: day,
        startTime: dto.startTime,
        endTime: dto.endTime,
        group,
        course,
        teacher,
        room,
        createdBy: fullUser,
      });

      createdSchedules.push(await this.courseScheduleRepository.save(schedule));
    }


    return new ResData('Schedules created successfully!', 201, createdSchedules);
  }


  async getAllFreeRooms(dayOfWeek: WeekDay, startTime: string, endTime: string) {

    if (startTime >= endTime) {
      throw new BadRequestException('Start time must be before end time');
    }

    const busyRooms = await this.roomRepository
      .createQueryBuilder('room')
      .leftJoin('room.schedules', 'schedule')
      .where('schedule.dayOfWeek = :day', { day: String(dayOfWeek).toUpperCase() })
      .andWhere('schedule.isActive = true')
      .andWhere(
        `schedule.startTime < :endTime AND schedule.endTime > :startTime`,
        { startTime, endTime }
      )
      .select(['room.id'])
      .getMany();

    const busyRoomIds = busyRooms.map(room => room.id);

    const freeRooms = await this.roomRepository.find({
      where: busyRoomIds.length > 0 ? { id: Not(In(busyRoomIds)) } : {},
    });

    return freeRooms.map(room => ({
      roomId: room.id,
      roomName: room.name,
    }));
  }



  async findAll(groupId?: string) {
    const whereCondition = groupId ? { group: { id: groupId } } : {};
    const allSchedules = await this.courseScheduleRepository.find({
      where: whereCondition,
      relations: ['group', 'course', 'teacher', 'room'],
      order: { dayOfWeek: 'ASC', startTime: 'ASC' },
    });

    if (!allSchedules.length) {
      throw new NotFoundException('No schedules found!');
    }
    return new ResData('Schedules found!', 200, allSchedules);
  }



  async findOne(id: string) {
    const schedule = await this.courseScheduleRepository.findOne({
      where: { id },
      relations: ['group', 'course', 'teacher', 'room'],
    });

    if (!schedule) {
      throw new NotFoundException('Schedule not found!');
    }

    return new ResData('Schedule found!', 200, schedule);
  }


  async update(id: string, dto: UpdateCourseScheduleDto): Promise<ResData<CourseSchedule>> {
    const schedule = await this.courseScheduleRepository.findOne({ where: { id } });
    if (!schedule) throw new NotFoundException('Schedule not found!');
    Object.assign(schedule, dto); // Apply changes directly to the entity
    await this.courseScheduleRepository.save(schedule);
    return new ResData('Schedule updated successfully!', 200, schedule);
  }


  async remove(id: string): Promise<ResData<null>> {
    const schedule = await this.courseScheduleRepository.findOne({ where: { id } });
    if (!schedule) throw new NotFoundException('Schedule not found!');

    await this.courseScheduleRepository.remove(schedule);
    return new ResData('Schedule removed successfully!', 200, null);
  }

}
