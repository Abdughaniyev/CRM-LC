import { ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateBranchDto } from './dto/create-branch.dto';
import { UpdateBranchDto } from './dto/update-branch.dto';
import { Branch } from './entities/branch.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ResData } from 'src/common/response-data/ResData';

@Injectable()
export class BranchesService {
  constructor(@InjectRepository(Branch) private readonly branchRepository: Repository<Branch>) { }
  async create(createBranchDto: CreateBranchDto): Promise<ResData<Branch>> {

    const branch = await this.branchRepository.findOne({ where: { name: createBranchDto.name } })
    if (branch) {
      throw new ConflictException('Branch already exists!')
    }

    if (createBranchDto.isMain) {
      const existingMain = await this.branchRepository.findOne({ where: { isMain: true } });
      if (existingMain) {
        throw new ConflictException('Main building already exists!');
      }
    }


    const newBranch = this.branchRepository.create(createBranchDto)
    const savedBranch = await this.branchRepository.save(newBranch)
    return new ResData('Building has been created successfully!', 201, savedBranch)
  }

  async findAll(): Promise<ResData<Branch[]>> {
    const allBranches = await this.branchRepository.find({ withDeleted: true })
    if (allBranches.length === 0) {
      return new ResData('No branches found!', 200, allBranches)
    }
    return new ResData('All branches have been found successfully!', 200, allBranches)
  }

  async findOne(id: string): Promise<ResData<Branch>> {
    const branch = await this.branchRepository.findOne({ where: { id }, relations: ['createdBy'], withDeleted: true })
    if (!branch) {
      throw new NotFoundException('No branch found!')
    }
    return new ResData('Branch has been found successfully!', 200, branch)
  }

  async update(id: string, updateBranchDto: UpdateBranchDto): Promise<ResData<Branch>> {
    const branch = await this.branchRepository.findOne({ where: { id } })
    if (!branch) {
      throw new NotFoundException('No branch found!')
    }

    if (updateBranchDto.name && updateBranchDto.name !== branch.name) {

      const existing = await this.branchRepository.findOne({ where: { name: updateBranchDto.name } })
      if (existing && existing.id !== id) {
        throw new ConflictException('Branch name already exists!')
      }
    }

    const { name, city, address, phone } = updateBranchDto;

    Object.assign(branch, { name, city, address, phone })
    const updatedCode = await this.branchRepository.save(branch)
    return new ResData('Branch has been updated successfully!', 200, updatedCode)
  }

  async remove(id: string): Promise<ResData<null>> {
    const branch = await this.branchRepository.findOne({ where: { id } })
    if (!branch) {
      throw new NotFoundException('No branch found!')
    }

    await this.branchRepository.delete(id)

    return new ResData('Branch has been removed successfully!', 200, null)
  }
}
