import { ApiProperty } from '@nestjs/swagger';
import {
    IsNotEmpty,
    IsString,
    IsPhoneNumber,
    Length,
    IsBoolean,
    IsOptional,
} from 'class-validator';

export class CreateBranchDto {
    @ApiProperty({ example: 'Tashkent Center', description: 'Name of the branch' })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ example: 'Tashkent', description: 'City where the branch is located' })
    @IsString()
    @IsNotEmpty()
    city: string;

    @ApiProperty({ example: '100 Main St, Yakkasaray', description: 'Full address of the branch' })
    @IsString()
    @IsNotEmpty()
    address: string;

    @ApiProperty({ example: '+998901234567', description: 'Branch contact phone number' })
    @IsString()
    @IsNotEmpty()
    @IsPhoneNumber('UZ')
    @Length(7, 20)
    phone: string;

    @ApiProperty({ example: true, required: false })
    @IsBoolean()
    @IsOptional()
    isMain?: boolean;
}
