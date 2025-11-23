import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateGroupStudentDto } from './dto/create-group_student.dto';
import { UpdateGroupStudentDto } from './dto/update-group_student.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { GroupStudent } from './entities/group_student.entity';
import { Repository } from 'typeorm';
import { ResData } from 'src/common/response-data/ResData';

@Injectable()
export class GroupStudentsService {
  constructor(@InjectRepository(GroupStudent) private readonly groupStudent: Repository<GroupStudent>) { }
  async create(createGroupStudentDto: CreateGroupStudentDto) {
    const { groupId, studentId } = createGroupStudentDto

    const isGroupStudentExist = await this.groupStudent.findOne({
      where: {
        group: { id: groupId },
        user: { id: studentId },
      }
    });
    if (isGroupStudentExist) {
      throw new ConflictException('Student already exists in this group!')
    }
    const newRelation = this.groupStudent.create({
      group: { id: groupId },
      user: { id: studentId },
      joinedAt: new Date(),
    })
    await this.groupStudent.save(newRelation)

    const savedStudent = await this.groupStudent.findOne({
      where: { id: newRelation.id },
      relations: ['group', 'user']
    })


    return new ResData('New student has been added to the group successfully!', 201, savedStudent)
  }

  async findAll(groupId: string) {
    const allStudents = await this.groupStudent.find({
      where: { group: { id: groupId } },
      relations: ['user', 'group']
    })
    return new ResData('All group students found successfully!', 200, allStudents);
  }


  async findOne(id: string) {
    const groupStudent = await this.groupStudent.findOne({
      where: { id },
      relations: ['group', 'user']
    })
    if (!groupStudent) {
      throw new NotFoundException('Student not found!')
    }
    return new ResData('Student has been found successfully!', 200, groupStudent);
  }

  async update(id: string, updateGroupStudentDto: UpdateGroupStudentDto) {
    const groupStudent = await this.groupStudent.findOne({
      where: { id },
      relations: ['group', 'user']
    })
    if (!groupStudent) {
      throw new NotFoundException('Student not found!')
    }
    const updatedStudent = await this.groupStudent.save({
      ...groupStudent,
      ...updateGroupStudentDto,
    });
    return new ResData('Student has been updated successfully!', 200, updatedStudent);

  }


  async remove(id: string) {
    const groupStudent = await this.groupStudent.findOne(
      {
        where: { id },
        relations: ['group', 'user']
      });
    if (!groupStudent) {
      throw new NotFoundException('Student not found!')
    }

    await this.groupStudent.delete(id)
    return new ResData('Student has been deleted successfully!', 200);
  }
}
