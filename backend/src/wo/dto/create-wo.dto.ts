// backend/src/wo/dto/create-wo.dto.ts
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
import { ClusterType, ReviewStatus } from '../schemas/wo.schema';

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
  pullRequestId: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateCommentDto)
  comments?: CreateCommentDto[];

  @IsNotEmpty()
  @IsString()
  analystName: string;

  @IsEnum(ReviewStatus)
  reviewStatus: ReviewStatus;

  @IsOptional()
  @IsString()
  change?: string;
}