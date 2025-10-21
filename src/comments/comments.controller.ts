import { Body, Controller, Delete, Get, Param, Post, Req, UnauthorizedException, UseGuards } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CreateCommentsDto } from './dto/createCommentsDto';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from 'src/auth/roles.decorator'; // 💡 Importe o decorador Roles
import { RolesOrGuard } from 'src/auth/rolesOrGuard.guard';

@Controller('comments')
export class CommentsController {
    constructor(private commentsService: CommentsService) {}
    
    // 👇 APLIQUE OS DOIS GUARDS E O DECORADOR DE ROLES
    @UseGuards(JwtAuthGuard, RolesOrGuard)
    @Roles('ADMIN', 'GESTOR', 'AVALIADOR', 'COMUM', 'STARTUP')
    @ApiBearerAuth()
    @Post()
    @ApiOperation({ summary: 'Criar um novo comentário' })
    @ApiConsumes('application/json')
    @ApiBody({ type: CreateCommentsDto })
    @ApiResponse({ status: 201, description: 'Comentário criado com sucesso.' })
    async create(@Body() data: CreateCommentsDto, @Req() req) {
        const { companyId, id: authorId } = req.user;
        return this.commentsService.create(data, companyId, authorId);
    }

    // 👇 APLIQUE OS DOIS GUARDS E O DECORADOR DE ROLES
    @UseGuards(JwtAuthGuard, RolesOrGuard)
    @Roles('ADMIN', 'GESTOR', 'AVALIADOR', 'COMUM', 'STARTUP')
    @ApiBearerAuth() // Adicione para consistência no Swagger
    @Get(':id/:type')
    @ApiOperation({ summary: 'Listar comentários por entidade' })
    findByEntity(@Param("id") id: string, @Param("type") type: string, @Req() req) {
        const {companyId} = req.user;
        return this.commentsService.findByEntity(id, type as any, companyId);
    }

    @UseGuards(JwtAuthGuard, RolesOrGuard)
    @Roles('ADMIN', 'GESTOR') // Apenas Admin e Gestor podem deletar
    @ApiBearerAuth()
    @Delete(':id')
    @ApiOperation({ summary: 'Deletar um comentário' })
    delete(@Param("id") commentId: string, @Req() req) {
        const {id: authorId, role} = req.user;
        return this.commentsService.delete(commentId, authorId, role);
    }
}