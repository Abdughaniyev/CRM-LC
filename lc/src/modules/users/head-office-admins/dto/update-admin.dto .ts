import { PartialType } from '@nestjs/swagger';
import { CreateHeadOfficeAdminDto } from './create-head-office-admin.dto';

export class UpdateHeadOfficeAdminDto extends PartialType(CreateHeadOfficeAdminDto) { }
