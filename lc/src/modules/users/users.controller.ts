import { Controller, Get, Body, Param, Delete, UseGuards, Patch } from '@nestjs/common';
import { UsersService } from './users.service';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Roles } from 'src/common/decorators/roles.decorator';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { RoleEnum } from 'src/common/enums/RoleEnum';
import { AuthGuard } from '@nestjs/passport';
import { UpdateUserDto } from './dto/update-user.dto';

@ApiTags('Super-admin')
// @ApiBearerAuth('access-token')
// @Roles(RoleEnum.SUPER_ADMIN)
// @UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  // Get all super-admins
  @Get('super-admins')
  async getAllSuperAdmins() {
    return this.usersService.getAllSuperAdmins();
  }


  //  Update a super-admin by ID
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }


  //  Delete a super-admin by ID
  @Delete(':id')
  async deleteSuperAdmin(@Param('id') id: string) {
    return this.usersService.deleteSuperAdmin(id);
  }

}
