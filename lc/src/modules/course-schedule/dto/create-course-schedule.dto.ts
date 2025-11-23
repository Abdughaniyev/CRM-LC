import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEnum, IsMilitaryTime, IsUUID } from 'class-validator';
import { WeekDay } from 'src/common/enums/Weekday.enum';

export class CreateCoursesScheduleDto {
    @ApiProperty({
        isArray: true,
        enum: WeekDay,
        example: [WeekDay.MONDAY, WeekDay.WEDNESDAY, WeekDay.FRIDAY],
        description: 'Day of the week the class is scheduled',
    })
    @IsEnum(WeekDay, { each: true })
    @Transform(({ value }) =>
        Array.isArray(value)
            ? value.map(v => String(v).toUpperCase())
            : String(value).toUpperCase()
    )
    @IsEnum(WeekDay, { each: true })
    dayOfWeek: WeekDay[];


    @ApiProperty({
        example: '09:00',
        description: 'Class start time in 24-hour format (HH:MM)',
    })
    @IsMilitaryTime()
    startTime: string;

    @ApiProperty({
        example: '10:30',
        description: 'Class end time in 24-hour format (HH:MM)',
    })
    @IsMilitaryTime()
    endTime: string;

    @ApiProperty({
        example: 'uuid',
        description: 'ID of the group that will attend the class',
        format: 'uuid'
    })
    @IsUUID()
    groupId: string;

    @ApiProperty({
        example: 'uuid',
        description: 'ID of the course being taught',
        format: 'uuid'
    })
    @IsUUID()
    courseId: string;

    @ApiProperty({
        example: 'uuid',
        description: 'ID of the assigned teacher',
        format: 'uuid'
    })
    @IsUUID()
    teacherId: string;

    @ApiProperty({ example: 'uuid', description: 'Room ID from the rooms table', format: 'uuid' })
    @IsUUID()
    roomId: string;

}

