import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsPhoneNumber, IsString, Matches, MinLength } from 'class-validator';
import { RoleEnum } from 'src/common/enums/RoleEnum';

export class CreateHeadOfficeAdminDto {
    @ApiProperty({ description: 'Enter full name', example: 'John Doe' })
    @IsNotEmpty()
    @IsString()
    fullName: string;

    @ApiProperty({ description: 'Enter email', example: 'hitpitgym04@gmail.com' })
    @IsEmail()
    email: string;

    @ApiProperty({ description: 'Enter password', example: '12345678' })
    @MinLength(8)
    password: string;

    @ApiProperty({ description: 'User passport series', example: 'AB6710683' })
    @IsString()
    @Matches(/^[A-Z]{2}\d{7}$/, {
        message: 'Passport series must be in format: two capital letters followed by seven digits (e.g. AB1234567)',
    })
    @IsOptional()
    passportSeries?: string;

    @ApiProperty({ description: 'Enter phone', example: '+998 99 123 21 54' })
    @IsPhoneNumber('UZ')
    phone: string;

    @IsEnum(RoleEnum) // if using enum
    @IsOptional()
    role: RoleEnum = RoleEnum.ADMIN

}
