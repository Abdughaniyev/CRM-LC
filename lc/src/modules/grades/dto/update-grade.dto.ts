import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateGradeDto } from './create-grade.dto';
import { IsNumber, IsOptional, IsUUID, Max, Min } from 'class-validator';

export class UpdateGradeDto extends PartialType(CreateGradeDto) {
    @ApiProperty({ description: 'Student score', example: 8.5 })
    @IsNumber({ maxDecimalPlaces: 2 })
    @Min(0)
    @Max(10)
    @IsOptional() // optional in update, required in create
    score?: number;

    @ApiProperty({ description: 'Group ID', example: '3f2b7a21-9e7f-4f1b-82a2-6d0b8c3c5e44' })
    @IsUUID()
    @IsOptional()
    groupId?: string;

    @ApiProperty({ description: 'Teacher note', example: 'Improved a lot in class' })
    @IsOptional()
    note?: string;
}