import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class CreateRoomDto {
    @ApiProperty({ description: 'Room name', example: 'Room A1' })
    @IsString()
    @IsNotEmpty()
    name: string;
}
