import { Body, Controller, Delete, Get, Param, Post, Req, UnauthorizedException, UseGuards } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CreateCommentsDto } from './dto/createCommentsDto';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from 'src/auth/roles.decorator';
import { RolesOrGuard } from 'src/auth/rolesOrGuard.guard';

@Controller('comments')
@UseGuards(JwtAuthGuard, RolesOrGuard) // Aplicando os guards em todo o controller
@ApiBearerAuth()
export class CommentsController {
    constructor(private commentsService: CommentsService) {}

    @Post()
    @Roles('ADMIN', 'GESTOR', 'AVALIADOR', 'COMUM', 'STARTUP')
    @ApiOperation({ summary: 'Criar um novo comentário' })
    async create(@Body() data: CreateCommentsDto, @Req() req) {
        // Agora vamos passar a role também para o método de criação
        const { companyId, id: authorId, role } = req.user;
        return this.commentsService.create(data, companyId, authorId, role);
    }

    @Get(':id/:type')
    @Roles('ADMIN', 'GESTOR', 'AVALIADOR', 'COMUM', 'STARTUP')
    @ApiOperation({ summary: 'Listar comentários por entidade' })
    findByEntity(@Param("id") id: string, @Param("type") type: string, @Req() req) {
        // Passando a role do usuário para o service
        const { companyId, role } = req.user;
        return this.commentsService.findByEntity(id, type as any, companyId, role);
    }

    @Delete(':id')
    @Roles('ADMIN', 'GESTOR')
    @ApiOperation({ summary: 'Deletar um comentário' })
    delete(@Param("id") commentId: string, @Req() req) {
        const { id: authorId, role } = req.user;
        return this.commentsService.delete(commentId, authorId, role);
    }
}