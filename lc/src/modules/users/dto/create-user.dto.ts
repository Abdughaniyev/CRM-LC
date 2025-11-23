
import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsPhoneNumber, IsString, Matches, MinLength } from "class-validator";
import { RoleEnum } from "src/common/enums/RoleEnum";

export class CreateUserDto {
    @ApiProperty({ description: 'Full name', example: 'John Doe' })
    @IsString()
    @IsNotEmpty()
    fullName: string;

    @ApiProperty({ description: 'Email', example: 'hitpitgym04@gmail.com' })
    @IsEmail()
    email: string;

    @ApiProperty({ description: 'Password', example: '12345678' })
    @MinLength(8)
    @IsString()
    password: string;

    @ApiProperty({ description: 'Phone', example: '+998 99 981 21 89' })
    @IsPhoneNumber('UZ')
    phone: string;

    @ApiProperty({ description: 'User role', example: 'student', enum: RoleEnum })
    @IsEnum(RoleEnum)
    roleEnum: RoleEnum;

    @ApiProperty({ description: 'User passport series', example: 'AB6710683' })
    @IsString()
    @Matches(/^[A-Z]{2}\d{7}$/, {
        message: 'Passport series must be in format: two capital letters followed by seven digits (e.g. AB1234567)',
    })
    @IsOptional()
    passportSeries?: string;


}
