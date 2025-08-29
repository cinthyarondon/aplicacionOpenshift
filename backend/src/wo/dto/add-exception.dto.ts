import { IsNotEmpty, IsString, IsDateString } from 'class-validator';

export class AddExceptionDto {
  @IsNotEmpty()
  @IsString()
  description: string;

  @IsNotEmpty()
  @IsDateString()
  commitmentDate: string;

  @IsNotEmpty()
  @IsString()
  approvedBy: string;
}