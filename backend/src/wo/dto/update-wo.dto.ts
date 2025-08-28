// backend/src/wo/dto/update-wo.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateWoDto } from './create-wo.dto';

export class UpdateWoDto extends PartialType(CreateWoDto) {}