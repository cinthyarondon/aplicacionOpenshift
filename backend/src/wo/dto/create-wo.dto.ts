import { 
  IsEnum, 
  IsNotEmpty, 
  IsString, 
  IsUrl, 
  IsOptional, 
  IsArray, 
  ValidateNested 
} from 'class-validator';
import { Type } from 'class-transformer';
import { ClusterType } from '../entities/wo.entity';

export class CreateCommentDto {
  @IsNotEmpty()
  @IsString()
  text: string;

  @IsNotEmpty()
  @IsString()
  author: string;
}

export class CreateWoDto {
  @IsEnum(ClusterType)
  cluster: ClusterType;

  @IsNotEmpty()
  @IsString()
  wo: string;

  @IsNotEmpty()
  @IsString()
  microservice: string;

  @IsNotEmpty()
  @IsString()
  namespace: string;

  @IsNotEmpty()
  @IsUrl()
  repositoryLink: string;

  @IsNotEmpty()
  @IsString()
  technology: string;

  @IsNotEmpty()
  @IsString()
  pullRequestId: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateCommentDto)
  comments?: CreateCommentDto[];

  @IsNotEmpty()
  @IsString()
  analystName: string;

  @IsNotEmpty()
  @IsString() // Ahora valida como string
  reviewStatus: string;

  @IsOptional()
  @IsString()
  change?: string;
}