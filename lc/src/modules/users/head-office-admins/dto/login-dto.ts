import { ApiProperty } from "@nestjs/swagger";
import { IsString, MinLength } from "class-validator";

export class HeadOfficeAdminLoginDto {
    @ApiProperty({ description: 'Enter email or phone', example: 'hitpitgym04@gmail.com' })
    @IsString()
    emailOrPhone: string;

    @ApiProperty({ description: 'Password', example: '12345678' })
    @IsString()
    @MinLength(8)
    password: string;
}
