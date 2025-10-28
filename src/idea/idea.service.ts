import { BadRequestException, Injectable, NotFoundException, Param, ForbiddenException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateIdeaDto } from './dto/createIdeaDto';
import { UpdateIdeaDto } from './dto/updateIdeaDto';

@Injectable()
export class IdeaService {
    constructor(private readonly prisma: PrismaService){}

    async create(data: CreateIdeaDto) {
        // 1. Encontrar o desafio para obter o companyId
        const challenge = await this.prisma.challenges.findUnique({
            where: { id: data.challengeId },
        });

        if (!challenge) {
            throw new NotFoundException(`Desafio com ID "${data.challengeId}" não encontrado.`);
        }
        
        // 💡 *** CORREÇÃO APLICADA AQUI *** 💡
        // 2. Validar se o desafio tem uma empresa associada
        if (!challenge.companyId) {
            throw new BadRequestException(
                `O desafio "${challenge.name}" não está associado a uma empresa e não pode receber ideias.`
            );
        }

        

        // 3. Usar o companyId validado do desafio para criar a ideia
        const idea = await this.prisma.idea.create({
            data: {
                title: data.title,
                description: data.description,
                stage: data.stage,
                priority: data.priority,
                author: {
                    connect: {
                        id: data.authorId,
                    },
                },
                challenges: {
                    connect: {
                        id: data.challengeId,
                    },
                },
                company: { 
                    connect: {
                        id: challenge.companyId, // Agora é seguro usar, pois sabemos que não é nulo
                    },
                },
            },
        });
        return idea;
    }
    async getAllIdeas(){
        return await this.prisma.idea.findMany()
    }


    async getIdeaById(id: string){
        const existing = await this.prisma.idea.findUnique({where: {id}})

        if(!existing){
            throw new NotFoundException(`Ideia com id:${id} não encontrado.`)
        }

        return existing
    }

    async getIdeasByChallengeId(challengeId: string){
        return await this.prisma.idea.findMany({
            where: {challengeId}
        })
    }

    async getIdeasByCompanyId(companyId: string){
        return await this.prisma.idea.findMany({
            where: {companyId}
        })
    }


    async update(id: string, data: UpdateIdeaDto){
        const existing = await this.prisma.idea.findUnique({where: {id}})

        if(!existing){
            throw new NotFoundException(`Ideia com id:${id} não encontrado.`)
        }

        return await this.prisma.idea.update({where: {id}, data})
    }

    async delete(id: string, userId: string, userRole: string) {
        const idea = await this.prisma.idea.findUnique({
            where: { id },
        });

        if (!idea) {
            throw new NotFoundException(`Ideia com ID ${id} não encontrada.`);
        }

        // Verifica se o usuário é o dono da ideia ou se tem a função de GESTOR/ADMIN
        const isOwner = idea.authorId === userId;
        const isManager = userRole === 'GESTOR' || userRole === 'ADMIN';

        if (!isOwner && !isManager) {
            throw new ForbiddenException('Você não tem permissão para excluir esta ideia.');
        }

        // Se a permissão for válida, deleta a ideia
        return this.prisma.idea.delete({
            where: { id },
        });
    }
    
}
