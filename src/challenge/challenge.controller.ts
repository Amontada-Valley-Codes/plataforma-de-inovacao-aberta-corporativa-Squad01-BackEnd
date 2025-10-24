import { Body, Controller, Delete, Get, Param, Post, Put, Query, Req, UploadedFiles, UseGuards, UseInterceptors } from "@nestjs/common";
import { CreateChallengeDTO } from "./dto/create-challenge.dto";
import { ChallengeService } from "./challenge.service";
import { UpdateChallengeDTO } from "./dto/uptade-challenge.dto";
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { RolesOrGuard } from "../auth/rolesOrGuard.guard";
import { FileFieldsInterceptor } from "@nestjs/platform-express";
import { Express } from "express";
import { CloudinaryService } from "src/auth/cloudinary.service";
import { ImageObject } from "src/auth/types/image-object";



@Controller('challenges')
export class ChallengeController {
    constructor(private readonly challengeService: ChallengeService, private cloudinary: CloudinaryService) { }

    @UseGuards(JwtAuthGuard, RolesOrGuard)
    @ApiBearerAuth()
    @Post()
    @UseInterceptors(FileFieldsInterceptor([{ name: 'images', maxCount: 1 }]))
    @ApiOperation({ summary: 'Criar um novo desafio ' })
    @ApiConsumes('multipart/form-data')
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        description: 'Dados para criar um novo desafio (multipart/form-data)',
        required: true,
        schema: {
            type: 'object',
            properties: {
                name: {
                    type: 'string',
                    example: 'Desafio de Inovação em Sustentabilidade',
                },
                startDate: {
                    type: 'string',
                    format: 'date',
                    example: '2025-11-01',
                },
                endDate: {
                    type: 'string',
                    format: 'date',
                    example: '2026-01-15',
                },
                area: {
                    type: 'string',
                    example: 'Energias Renováveis',
                },
                description: {
                    type: 'string',
                    example:
                        'Buscamos soluções criativas e tecnológicas para reduzir o desperdício energético em ambientes industriais.',
                },
                typePublication: {
                    type: 'string',
                    enum: ['PUBLICO', 'RESTRITO'],
                    example: 'PUBLICO',
                },
                status: {
                    type: 'string',
                    enum: ['ATIVO', 'INATIVO'],
                    example: 'ATIVO',
                },
                companyId: {
                    type: 'string',
                    example: 'empresa-123',
                },
                tags: {
                    type: 'string',
                    enum: ['IA', 'FINTECH', 'SUSTENTABILIDADE', 'EDTECH'],
                    example: 'SUSTENTABILIDADE',
                },
                categoria: {
                    type: 'string',
                    enum: ['TECNOLOGIA', 'SOCIAL', 'AMBIENTAL', 'EDUCACIONAL'],
                    example: 'AMBIENTAL',
                },
                images: {
                    type: 'string',
                    format: 'binary',
                    description: 'Upload de imagem (aceita apenas 1 arquivo)',
                },
            },
        },
    })  
    @ApiResponse({ status: 200, description: 'Desafio criado com sucesso' })
    @ApiResponse({ status: 404, description: 'Desafio não encontrado' })
    @ApiResponse({ status: 500, description: 'Erro interno no servidor' })
    @UseInterceptors(FileFieldsInterceptor([{ name: 'images', maxCount: 1 }]))
    async create(
        @Body() dto: CreateChallengeDTO, 
        @Req() req, 
        @UploadedFiles() files?: { images?: Express.Multer.File[] }
    ) {
        let imageUrls: string[] = [];

        // Lógica de upload e extração da URL
        if (files && files.images && files.images.length > 0) {
            // 1. Faz o upload e recebe um array de ImageObject
            const uploadResults: ImageObject[] = await Promise.all(
                files.images.map(file => this.cloudinary.uploadImage(file.buffer))
            );
            // 2. 💡 CORREÇÃO: Extrai apenas a propriedade 'url' de cada objeto
            imageUrls = uploadResults.map(result => result.url);

        } else if (dto.images && dto.images.length > 0) {
            imageUrls = dto.images;
        }

        const dtoWithImages = {
            ...dto,
            images: imageUrls // Agora 'imageUrls' é corretamente um string[]
        };
        
        return this.challengeService.create(dtoWithImages);
    }

    @UseGuards(JwtAuthGuard, RolesOrGuard)
    @ApiBearerAuth()
    @Get('findAllPaginated')
    @ApiOperation({ summary: 'Listar todos os desafios paginados' })
    @ApiResponse({ status: 200, description: 'Lista de desafios paginada retornada com sucesso' })
    @ApiResponse({ status: 404, description: 'Desafios não encontrado' })
    @ApiResponse({ status: 500, description: 'Erro interno no servidor' })
    
    findAllPaginated(@Query('page') page: string, @Query('limit') limit: string) {
        return this.challengeService.findAllPaginated(
            page ? parseInt(page) : 1,
            limit ? parseInt(limit) : 10,
        )
    }

    

    @Get('findByPublic')
    @ApiOperation({ summary: 'Listar os desafios públicos ' })
    @ApiResponse({ status: 200, description: 'Lista de desafios públicos retornado com sucesso' })
    @ApiResponse({ status: 404, description: 'Desafios não encontrado' })
    @ApiResponse({ status: 500, description: 'Erro interno no servidor' })
    findByPublic() {
        return this.challengeService.findByPublic()
    }

    @UseGuards(JwtAuthGuard, RolesOrGuard)
    @ApiBearerAuth()
    @Get('findByRestricted')
    @ApiOperation({ summary: 'Listar os desafios restritos ' })
    @ApiResponse({ status: 200, description: 'Lista de desafios restritos retornado com sucesso' })
    @ApiResponse({ status: 404, description: 'Desafio não encontrado' })
    @ApiResponse({ status: 500, description: 'Erro interno no servidor' })
    findByRestricted() {
        return this.challengeService.findByRestricted()
    }

    @UseGuards(JwtAuthGuard, RolesOrGuard)
    @ApiBearerAuth()
    @Get('findByCompany/:companyId')
    @ApiOperation({ summary: 'Listar os desafios por empresa ' })
    @ApiResponse({ status: 200, description: 'Lista de desafios por empresa retornada com sucesso' })
    @ApiResponse({ status: 404, description: 'Desafios não encontrado' })
    @ApiResponse({ status: 500, description: 'Erro interno no servidor' })
    findByCompany(@Param('companyId') companyId: string) {
        return this.challengeService.findByCompany(companyId)
    }

    @UseGuards(JwtAuthGuard, RolesOrGuard)
    @ApiBearerAuth()
    @Get(':id')
    @ApiOperation({ summary: 'Listar o desafio por id ' })
    @ApiResponse({ status: 200, description: 'Desafio encontrado com sucesso' })
    @ApiResponse({ status: 404, description: 'Desafio não encontrado' })
    @ApiResponse({ status: 500, description: 'Erro interno no servidor' })
    findById(@Param('id') id: string) {
        return this.challengeService.findById(id)
    }

    @UseGuards(JwtAuthGuard, RolesOrGuard)
    @ApiBearerAuth()
    @Put(':id')
    @ApiOperation({ summary: 'Atualizar um desafio por ID ' })
    @ApiConsumes('application/json')
    @ApiResponse({ status: 200, description: 'Desafio atualizado com sucesso' })
    @ApiResponse({ status: 400, description: 'Dados inválidos' })
    @ApiResponse({ status: 404, description: 'Desafio não encontrado' })
    @ApiResponse({ status: 500, description: 'Erro interno no servidor' })
    update(@Param('id') id: string, @Body() dto: UpdateChallengeDTO) {
        return this.challengeService.update(id, dto)
    }

    @UseGuards(JwtAuthGuard, RolesOrGuard)
    @ApiBearerAuth()
    @Delete(':id')
    @ApiOperation({ summary: 'Deletar um desafio por ID ' })
    @ApiResponse({ status: 200, description: 'Desafio deletado com sucesso' })
    @ApiResponse({ status: 404, description: 'Desafio não encontrado' })
    @ApiResponse({ status: 500, description: 'Erro interno no servidor' })
    delete(@Param('id') id: string) {
        return this.challengeService.delete(id)
    }
}