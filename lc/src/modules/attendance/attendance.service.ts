import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Group } from '../groups/entities/group.entity';
import { Between, Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';
import { Attendance } from './entities/attendance.entity';
import { ResData } from 'src/common/response-data/ResData';
import { RoleEnum } from 'src/common/enums/RoleEnum';
import { JwtUser } from 'src/common/interfaces/jwtUser';

@Injectable()
export class AttendanceService {

  constructor(
    @InjectRepository(Group) private readonly groupRepository: Repository<Group>,
    @InjectRepository(User) private readonly studentRepository: Repository<User>,
    @InjectRepository(Attendance) private readonly attendanceRepository: Repository<Attendance>,
  ) { }

  async create(createAttendanceDto: CreateAttendanceDto) {

    const group = await this.groupRepository.findOne({ where: { id: createAttendanceDto.groupId } })
    const student = await this.studentRepository.findOne({ where: { id: createAttendanceDto.studentId } })
    if (!group) throw new NotFoundException('No group found!')
    if (!student) throw new NotFoundException('No student found!')

    const attend = this.attendanceRepository.create({
      group,
      student,
      status: createAttendanceDto.status,
      date: createAttendanceDto.date ? new Date(createAttendanceDto.date) : new Date(),
    })

    const savedAttendance = await this.attendanceRepository.save(attend)
    return new ResData('Attendance has been created successfully!', 201, savedAttendance)
  }

  async findAll(
    filters: { groupId?: string; studentId?: string; date?: Date },
    user: JwtUser,

  ) {
    const { groupId, studentId, date } = filters;
    const where: Record<string, any> = {};

    // restrict students:
    if (user.roleEnum === RoleEnum.STUDENT) {
      where.student = { id: user.id }
    }
    else {
      if (groupId) where.group = { id: groupId };
      if (studentId) where.student = { id: studentId };
    }

    if (date) {
      const start = new Date(date);
      start.setHours(0, 0, 0, 0);
      const end = new Date(date);
      end.setHours(23, 59, 59, 999);
      where.date = Between(start, end);
    }
    const attendanceList = await this.attendanceRepository.find({
      where,
      relations: ['group', 'student'],
    });
    if (!attendanceList.length) return new ResData('No attendance records found!', 404);
    return new ResData('Attendance list fetched successfully!', 200, attendanceList);
  }

  async findOne(id: string, user: JwtUser) {

    const attend = await this.attendanceRepository.findOne({ where: { id }, relations: ['group', 'student'] })
    if (!attend) throw new NotFoundException('No attendance founddd!!')

    const isStudent = user.roleEnum === RoleEnum.STUDENT
    if (isStudent && attend.student.id !== user.id) {
      throw new ForbiddenException('You are not allowed to view this attendance record');

    }


    return new ResData('Attendance found successfully!', 200, attend)
  }

  async update(id: string, updateAttendanceDto: UpdateAttendanceDto) {
    const attendance = await this.attendanceRepository.findOne({ where: { id }, relations: ['group', 'student'] })

    if (!attendance) throw new NotFoundException('No attendance found!')

    Object.assign(attendance, {
      status: updateAttendanceDto.status ?? attendance.status,
      date: updateAttendanceDto.date ?? attendance.date,
    })

    await this.attendanceRepository.save(attendance)
    return new ResData('Attendance has been updated successfully!', 200, attendance)
  }

  async remove(id: string) {
    const attendance = await this.attendanceRepository.findOne({ where: { id }, relations: ['group', 'student'] })
    if (!attendance) throw new NotFoundException('No attendance found!')
    await this.attendanceRepository.remove(attendance)
    return new ResData('Attendance has been deleted successfull!', 200)
  }
}
