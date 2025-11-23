import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateGroupDto } from './dto/create-group.dto';
import { UpdateGroupDto } from './dto/update-group.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Group } from './entities/group.entity';
import { Repository } from 'typeorm';
import { ResData } from 'src/common/response-data/ResData';

@Injectable()
export class GroupsService {
  constructor(@InjectRepository(Group) private readonly groupRepository: Repository<Group>) { }

  async create(createGroupDto: CreateGroupDto) {
    createGroupDto.name = createGroupDto.name.trim()
    const isGroupExist = await this.groupRepository.findOne({ where: { name: createGroupDto.name } })
    if (isGroupExist) throw new ConflictException('Group already exists!')

    const group = this.groupRepository.create({
      name: createGroupDto.name,
      startDate: createGroupDto.startDate,
      endDate: createGroupDto.endDate,
      status: createGroupDto.status ?? 'ACTIVE',
      teacher: { id: createGroupDto.teacherId },
      course: { id: createGroupDto.courseId },
      branch: { id: createGroupDto.branchId },
    });

    const savedGroup = await this.groupRepository.save(group)
    return new ResData('Group has been created successfully!', 201, savedGroup)
  }

  async findAll(branchId?: string) {
    const whereCondition = branchId ? { branch: { id: branchId } } : {};
    const allGroups = await this.groupRepository.find({
      where: whereCondition,
      relations: ['teacher', 'course', 'branch'],
    });

    return new ResData('All groups found successfully!', 200, allGroups);
  }


  async findOne(id: string) {
    const group = await this.groupRepository.findOne({
      where: { id },
      relations: ['branch', 'course', 'teacher']
    })
    if (!group) throw new NotFoundException('No group found!')
    return new ResData('Group has been found successfully!', 200, group)
  }

  async update(id: string, updateGroupDto: UpdateGroupDto) {
    const group = await this.groupRepository.findOne({ where: { id } })
    if (!group) throw new NotFoundException('No group found!')

    const { name, status, } = updateGroupDto;

    Object.assign(group,
      {
        name: name?.trim(),
        status,
      })

    await this.groupRepository.save(group)
    const updatedGroup = await this.groupRepository.findOne({ where: { id } })
    if (!updatedGroup) throw new NotFoundException('No group found!')
    return new ResData('Group has been updated successfully!', 200, group)

  }
  async remove(id: string): Promise<ResData<null>> {
    const isGroupExist = await this.groupRepository.findOne({ where: { id } })
    if (!isGroupExist) throw new NotFoundException('No group found!')
    await this.groupRepository.delete(id)

    return new ResData('Group has been deleted successfully!', 200, null)
  }
}
