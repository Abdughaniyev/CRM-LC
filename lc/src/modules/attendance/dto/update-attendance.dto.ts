import { ApiPropertyOptional } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsDate, IsEnum, IsOptional } from "class-validator";
import { AttendanceEnum } from "src/common/enums/AttendanceEnum";

export class UpdateAttendanceDto {

    @ApiPropertyOptional({
        description: 'Attendance date',
        example: '2025-09-22'
    })
    @IsOptional()
    @IsDate()
    @Type(() => Date)
    date?: Date;

    @ApiPropertyOptional({
        description: 'Attendance status',
        enum: AttendanceEnum,
        example: AttendanceEnum.PRESENT
    })
    @IsOptional()
    @IsEnum(AttendanceEnum)
    status?: AttendanceEnum;
}
