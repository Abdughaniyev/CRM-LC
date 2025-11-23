import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsDate, IsEnum, IsNotEmpty, IsOptional, IsUUID } from "class-validator";
import { AttendanceEnum } from "src/common/enums/AttendanceEnum";

export class CreateAttendanceDto {

    @ApiProperty({
        description: 'Group id',
        example: 'uuid'
    })
    @IsUUID()
    @IsNotEmpty()
    groupId: string


    @ApiProperty({
        description: 'Student id',
        example: 'uuid'
    })
    @IsUUID()
    @IsNotEmpty()
    studentId: string

    @ApiProperty({
        description: ' Attendance date',
        example: '2025-09-22'
    })
    @IsOptional()
    @IsDate()
    @Type(() => Date)
    date?: Date;

    @ApiProperty({
        description: 'Attendance status',
        enum: AttendanceEnum,
        example: AttendanceEnum.PRESENT
    })
    @IsNotEmpty()
    @IsEnum(AttendanceEnum)
    status: AttendanceEnum;
}



