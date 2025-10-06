// update-evaluation.dto.ts
import { IsEnum, IsOptional } from 'class-validator';
import { Stage } from '@prisma/client';

export class UpdateEvaluationDto {
  @IsEnum(Stage)
  @IsOptional()
  stage?: Stage;
}
