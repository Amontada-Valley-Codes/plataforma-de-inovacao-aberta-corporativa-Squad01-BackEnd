// create-evaluation.dto.ts
import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { Stage } from '@prisma/client';

export class CreateEvaluationDto {
  @IsEnum(Stage)
  stage: Stage;

  @IsString()
  @IsNotEmpty()
  ideaId: string;

  @IsString()
  @IsNotEmpty()
  evaluatorId: string;
}
