import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';
import { GroupStatus } from 'src/common/enums/Group.status';



export class CreateGroupDto {
  @ApiProperty({ example: 'Frontend Bootcamp', description: 'Name of the group' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: '2025-08-01', description: 'Start date of the group', required: false })
  @IsOptional()
  @IsDateString()
  startDate?: Date;

  @ApiProperty({ example: '2025-12-01', description: 'End date of the group', required: false })
  @IsOptional()
  @IsDateString()
  endDate?: Date;

  @ApiProperty({ enum: GroupStatus, default: GroupStatus.ACTIVE, description: 'Group status' })
  @IsOptional()
  @IsEnum(GroupStatus)
  status?: GroupStatus;

  @ApiProperty({ example: 'uuid-of-teacher', description: 'Teacher user ID (UUID)', format: 'uuid' })
  @IsUUID()
  @IsNotEmpty()
  teacherId: string;

  @ApiProperty({ example: 'uuid-of-course', description: 'Course ID (UUID)', format: 'uuid' })
  @IsUUID()
  @IsNotEmpty()
  courseId: string;

  @ApiProperty({ example: 'uuid-of-branch', description: 'Branch ID (UUID)', format: 'uuid' })
  @IsUUID()
  @IsNotEmpty()
  branchId: string;
}
