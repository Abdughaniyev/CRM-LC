import { ApiProperty } from "@nestjs/swagger";
import { IsDateString, IsNotEmpty, IsUUID } from "class-validator";

export class CreateGroupStudentDto {
    @ApiProperty({
        description: 'Group ID', example: '550e8400-e29b-41d4-a716-446655440000'
    })
    @IsUUID()
    groupId: string;

    @ApiProperty({
        description: 'Student ID', example: '550e8400-e29b-41d4-a716-446655440000'
    })
    @IsUUID()
    studentId: string;
}
