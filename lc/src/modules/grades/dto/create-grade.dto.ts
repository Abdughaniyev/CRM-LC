import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsDate, IsNotEmpty, IsNumber, IsOptional, IsUUID, Max, Min } from "class-validator";

export class CreateGradeDto {

    @ApiProperty({ description: 'Student score', example: 7.5 })
    @IsNumber({ maxDecimalPlaces: 2 })
    @IsNotEmpty()
    @Min(0)
    @Max(10)
    score: number;

    @ApiProperty({ description: 'Group ID', example: '3f2b7a21-9e7f-4f1b-82a2-6d0b8c3c5e44' })
    @IsUUID()
    @IsNotEmpty()
    groupId: string;


    @ApiProperty({ description: 'Student ID', example: 'c1a9e9a5-4d3d-4f1f-9b0b-732dcb5a07a1' })
    @IsUUID()
    @IsNotEmpty()
    studentId: string;

    @ApiProperty({ description: 'Assigned date', example: '2025-06-27', required: false })
    @IsDate()
    @IsOptional()
    @Type(() => Date)
    dateAssigned?: Date;


    @ApiProperty({ description: 'Teacher note', example: 'Very active in class' })
    @IsOptional()
    note?: string;
}
