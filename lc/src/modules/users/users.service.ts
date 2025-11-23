import { Injectable, NotFoundException } from '@nestjs/common';
import { ResData } from 'src/common/response-data/ResData';
import { RoleEnum } from 'src/common/enums/RoleEnum';
import { User } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UpdateUserDto } from './dto/update-user.dto';


@Injectable()
export class UsersService {

  constructor(@InjectRepository(User) private readonly userRepository: Repository<User>) { }
  
  async getAllSuperAdmins(): Promise<ResData<Partial<User>[]>> {
    const superAdmins = await this.userRepository.find({
      where: { roleEnum: RoleEnum.SUPER_ADMIN },
      select: ['id', 'fullName', 'email', 'phone', 'createdAt'],
    });
    return new ResData('List of Super Admins', 200, superAdmins);
  }



  async update(id: string, updateUserDto: UpdateUserDto): Promise<ResData<User>> {
    const superAdmin = await this.userRepository.findOne({ where: { id, roleEnum: RoleEnum.SUPER_ADMIN } })
    if (!superAdmin) {
      throw new NotFoundException('No super-admin found!')
    }
    Object.assign(superAdmin, updateUserDto)
    const savedCode = await this.userRepository.save(superAdmin)
    return new ResData('Super-admin has been updated successfuly!', 200, savedCode)
  }



  async deleteSuperAdmin(id: string): Promise<ResData<string>> {
    const superAdmin = await this.userRepository.findOne({
      where: { id, roleEnum: RoleEnum.SUPER_ADMIN },
    });

    if (!superAdmin) {
      throw new NotFoundException('Super-admin not found!');
    }

    await this.userRepository.remove(superAdmin);

    return new ResData('Super-admin deleted successfully', 200, id);
  }

}
