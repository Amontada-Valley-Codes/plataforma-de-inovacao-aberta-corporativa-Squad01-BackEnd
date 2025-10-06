import { ApiProperty } from "@nestjs/swagger"
import { Stage, Status, TypePublication } from "@prisma/client"
import { IsDate, IsEnum, IsOptional, isString, IsString } from "class-validator"
import { Type } from "class-transformer"

export class CreateChallengeDTO {
    @ApiProperty({
        description: 'Nome do Projeto',
        example: 'Automação de Processos Financeiros'
    })
    @IsString()
    name: string
    
    @ApiProperty({
        description: 'Etapa do Funil',
        example: 'GERACAO',
        enum: Stage
    })
    @IsEnum(Stage)
    stage: Stage

    @ApiProperty({
        description: 'Data do Início do Projeto',
        example: '2024-01-15'
    })
    @IsDate()
    @Type(() => Date)
    startDate: Date

    @ApiProperty({
        description: 'Data Final do Projeto',
        example: '2024-03-15'
    })
    @IsDate()
    @Type(() => Date)
    endDate: Date

    @ApiProperty({
        description: 'Área do Desafio',
        example: 'FinTech'
    })
    @IsString()
    area: string

    @ApiProperty({
        description: 'Descrição do Projeto',
        example: 'Buscar soluções inovadoras para automatizar processos financeiros internos, reduzindo custos operacionais e aumentando a eficiência.'
    })
    @IsString()
    description: string

    @ApiProperty({
        description: 'Tipo de Publicação do Desafio',
        example: 'RESTRITO',
        enum: TypePublication
    })
    @IsEnum(TypePublication)
    typePublication: TypePublication

    @ApiProperty({
        description: 'Status do Desafio',
        example: 'INATIVO',
        enum: Status
    })
    @IsEnum(Status)
    status: Status

    @ApiProperty({
        description: 'Id da Empresa',
        example: 'companyId-01'
    })
    @IsOptional()
    @IsString()
    companyId?: string
}