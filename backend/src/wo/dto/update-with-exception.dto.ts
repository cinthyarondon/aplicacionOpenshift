import { IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { UpdateWoDto } from './update-wo.dto';
import { AddExceptionDto } from './add-exception.dto';

export class UpdateWithExceptionDto extends UpdateWoDto {
  @IsOptional()
  @ValidateNested()
  @Type(() => AddExceptionDto)
  exceptionData?: AddExceptionDto;
}