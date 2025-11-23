import { PartialType } from '@nestjs/swagger';
import { CreateRoomDto } from './create-room.dto';

export class UpdateRoomDto extends PartialType(CreateRoomDto) {}


/*


{
  "dayOfWeek": [
    "MONDAY",
    "WEDNESDAY",
    "FRIDAY"
  ],
  "startTime": "09:00",
  "endTime": "10:30",
  "groupId": "ddbffa27-4708-4260-97ec-e8ce3056b9a0",
  "courseId": "38c5a270-c185-4c05-b73d-83164911be91",
  "teacherId": "bc8a009b-2a5b-4ce2-bb15-dd234e3fd660",
  "roomId": "uuid"
}
*/