import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString, MinLength, IsUUID, IsPhoneNumber, Matches, IsOptional, IsEnum } from "class-validator";
import { RoleEnum } from "src/common/enums/RoleEnum";

export class CreateStudentDto {
    @ApiProperty({ example: "John Smith", description: "Full name of the student" })
    @IsNotEmpty()
    @IsString()
    fullName: string;

    @ApiProperty({ example: "student@gmail.com", description: "Email address for login" })
    @IsEmail()
    email: string;

    @ApiProperty({ example: "12345678", description: "Password must be at least 8 characters" })
    @MinLength(8)
    @IsString()
    password: string;

    @ApiProperty({ example: "+998 99 912 34 56", description: "Phone number of the student" })
    @IsString()
    @IsPhoneNumber('UZ')
    phone: string;

    @IsEnum(RoleEnum)
    @IsOptional()
    role: RoleEnum = RoleEnum.STUDENT

    @ApiProperty({ description: 'Student passport series', example: 'AB6710683' })
    @IsString()
    @Matches(/^[A-Z]{2}\d{7}$/, {
        message: 'Passport series must be in format: two capital letters followed by seven digits (e.g. AB1234567)',
    })
    @IsOptional()
    passportSeries?: string;

    @ApiProperty({
        example: "f1a2b3c4-d5e6-7890-ab12-34567890cdef",
        description: "UUID of the teacher this student belongs to",
         format:'uuid'
    })
    @IsUUID()
    teacherId: string;


}
