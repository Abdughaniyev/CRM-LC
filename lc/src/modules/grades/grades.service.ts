import { ForbiddenException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateGradeDto } from './dto/create-grade.dto';
import { UpdateGradeDto } from './dto/update-grade.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Grade } from './entities/grade.entity';
import { Repository } from 'typeorm';
import { ResData } from 'src/common/response-data/ResData';
import { User } from '../users/entities/user.entity';
import { RoleEnum } from 'src/common/enums/RoleEnum';
import { Group } from '../groups/entities/group.entity';
import { JwtUser } from 'src/common/interfaces/jwtUser';

@Injectable()
export class GradesService {

  constructor(

    @InjectRepository(Grade)
    private readonly gradeRepository: Repository<Grade>,

    @InjectRepository(Group)
    private readonly groupRepository: Repository<Group>,

    @InjectRepository(User)
    private readonly studentRepository: Repository<User>) { }

  async create(createGradeDto: CreateGradeDto) {
    const student = await this.studentRepository.findOne({ where: { id: createGradeDto.studentId } })
    const group = await this.groupRepository.findOne({ where: { id: createGradeDto.groupId } })
    if (!group) throw new NotFoundException('No group found!')
    if (!student || student.roleEnum !== RoleEnum.STUDENT) throw new NotFoundException('No student found!')
    const grade = this.gradeRepository.create({
      score: createGradeDto.score,
      dateAssigned: createGradeDto.dateAssigned,
      note: createGradeDto.note,
      student,
      group,
    })
    const saveGrade = await this.gradeRepository.save(grade)
    return new ResData('Student grade has been created  successfully!', 201, saveGrade)
  }

  async findOneStudentGrades(studentId: string, requester: JwtUser) {
    const grades = await this.gradeRepository.find({
      where: { student: { id: studentId } },
      relations: ['student', 'group'],
    })

    if (requester.roleEnum === RoleEnum.STUDENT && requester.id !== studentId) {
      throw new ForbiddenException('You can only access your own grades!');
    }
    if (!grades || grades.length === 0) {
      return new ResData('No grades found for this student', 200, []);
    }
    for (const grade of grades) {
      if (!grade.student) {
        throw new NotFoundException(`Student not found for grade ${grade.id}`);
      }
    }

    return new ResData('Student grade has been retrieved successfully!', 200, grades)
  }
  async findAll() {
    const allGrades = await this.gradeRepository.find()
    if (allGrades.length === 0) {
      return new ResData('No grades found!', 200, [])
    }
    return new ResData('All grades have beeb found successfully!', 200, allGrades)
  }

  async findOne(id: string) {
    const grade = await this.gradeRepository.findOne({ where: { id }, relations: ['student', 'group'] })
    if (!grade) throw new NotFoundException('No student found!')
    return new ResData('Student grade has been retrieved successfully!', 200, grade)
  }

  async update(id: string, updateGradeDto: UpdateGradeDto) {
    const grade = await this.gradeRepository.findOne({
      where: { id },
      relations: ['student', 'group']
    });

    if (!grade) throw new NotFoundException('Grade not found!');

    // Update group if needed
    if (updateGradeDto.groupId) {
      const group = await this.groupRepository.findOne({ where: { id: updateGradeDto.groupId } });
      if (!group) throw new NotFoundException('Group not found!');
      grade.group = group;
    }

    // Update allowed fields
    ['note', 'score'].forEach(field => {
      if (updateGradeDto[field] !== undefined) grade[field] = updateGradeDto[field];
    });

    await this.gradeRepository.save(grade);

    // Return updated grade with relations
    return new ResData(
      'Student grade has been updated successfully!',
      200,
      await this.gradeRepository.findOne({ where: { id }, relations: ['student', 'group'] })
    );
  }


  async remove(id: string) {
    const grade = await this.gradeRepository.findOne({ where: { id }, relations: ['student'] })
    if (!grade) throw new NotFoundException('No grade found!')
    await this.gradeRepository.delete(id)
    return new ResData('Student grade has been deleted successfully!', 200)
  }
}
