import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEvaluationDto } from './dto/create-evaluation.dto';
import { UpdateEvaluationDto } from './dto/update-evaluation.dto';

@Injectable()
export class EvaluationsService {
  constructor(private prisma: PrismaService) {}

  async create(createEvaluationDto: CreateEvaluationDto) {
    const { ideaId, evaluatorId, stage, criteria } = createEvaluationDto;

    const ideaExists = await this.prisma.idea.findUnique({ where: { id: ideaId } });
    if (!ideaExists) {
      throw new NotFoundException(`Idea com ID ${ideaId} não encontrada.`);
    }

    const evaluatorExists = await this.prisma.user.findUnique({ where: { id: evaluatorId } });
    if (!evaluatorExists) {
      throw new NotFoundException(`Avaliador com ID ${evaluatorId} não encontrado.`);
    }

    // 💡 INÍCIO DA CORREÇÃO
    // Transforma o objeto 'criteria' em um array de registros para o Prisma.
    const criteriaForDb = criteria 
      ? Object.entries(criteria).map(([key, value]) => ({
          name: key, // Ex: 'alignment', 'viability'
          value: typeof value === 'boolean' ? value : value === 'true', // Garante boolean para o campo 'value'
        }))
      : [];
    // 💡 FIM DA CORREÇÃO

    const evaluation = await this.prisma.evaluations.create({
      data: {
        stage,
        ideaId,
        evaluatorId,
        // 💡 USA A SINTAXE DE CRIAÇÃO RELACIONAL DO PRISMA
        criteria: {
          create: criteriaForDb,
        },
      },
    });
    return evaluation;
  }

  async findAll() {
    return this.prisma.evaluations.findMany({
      include: {
        idea: true,
        evaluator: true,
        criteria: true,
        comments: true,
      },
    });
  }

  async findOne(id: string) {
    const evaluation = await this.prisma.evaluations.findUnique({
      where: { id },
      include: {
        idea: true,
        evaluator: true,
        criteria: true,
        comments: true,
      },
    });

    if (!evaluation) {
      throw new NotFoundException('Avaliação não encontrada');
    }

    return evaluation;
  }

  async update(id: string, dto: UpdateEvaluationDto) {
    const existing = await this.findOne(id);

    if(!existing){
      throw new NotFoundException(`Avaliação com ID ${id} não existente!`)
    }

    return this.prisma.evaluations.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.evaluations.delete({
      where: { id },
    });
  }
}
