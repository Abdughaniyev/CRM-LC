import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, IsUUID, Max } from "class-validator";

export class CreateCourseDto {

    @ApiProperty({ description: 'Course name', example: 'Data analytics' })
    @IsString()
    @IsNotEmpty()
    courseName: string;

    @ApiProperty({ description: 'Course description', example: 'Lorem ipsum la omre' })
    @IsString()
    @IsOptional()
    description?: string;

    @ApiProperty({ description: 'Course cost', example: 600.00 })
    @IsNumber({ maxDecimalPlaces: 2 })
    @IsNotEmpty()
    @IsPositive()
    price: number;


    @ApiProperty({ description: 'ID of the teacher conducting the course', example: 'uuid', format: 'uuid' })
    @IsUUID()
    teacherId: string;


    @ApiProperty({ description: 'Course Duration Months', example: 3 })
    @IsNumber()
    @IsNotEmpty()
    @IsPositive()
    @Max(12)
    durationMonths: number;


}
