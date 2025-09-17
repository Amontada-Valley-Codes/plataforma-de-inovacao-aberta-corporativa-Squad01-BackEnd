import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
  ParseIntPipe,
} from '@nestjs/common';
import { StartupService } from './startup.service';
import { Prisma } from '@prisma/client';
import { ApiAcceptedResponse, ApiBody, ApiOperation, ApiProperty, ApiResponse } from '@nestjs/swagger';
import { createStartupDTO } from './dto/create-startup.dto';
import { UpdateStartupDTO } from './dto/update-startup.dto';

@Controller('startups')
export class StartupController {
  constructor(private readonly startupService: StartupService) {}

  @Post()
  @ApiOperation({ summary: 'Criar uma startup'})
  @ApiResponse({status: 200, description: 'Usuário criado com sucesso'})
  @ApiResponse({status: 500, description: "usuario irterno" })
  create(@Body() data: createStartupDTO) {
    return this.startupService.create(data);
  }

  @Get()
  @ApiOperation({summary:'lista todos usarios'})
  @ApiResponse({status: 200, description: 'lista de usuario  retornada com sucesso'})
  @ApiResponse({status:404, description:'usuario não encotrado'})
  @ApiResponse({status: 500,description:'erro interno no servidor'})
  findAll() {
    return this.startupService.findAll();
  }

  @Get(':id')
  @ApiOperation({summary:'lista por iD'})
  @ApiResponse({status:200,description:'usuario encotrado com sucesso'})
  @ApiResponse({status:404, description:'usuario nao encontrado'})
  @ApiResponse({status:500,description:'erro interno do servidor'})
  findOne(@Param('id') id: string) {
    return this.startupService.findOne(id);
    where: { id}
  }

  @Put(':id')
  @ApiOperation({summary:'Atualiza um usuario por ID'})
  @ApiResponse({status:200,description:'usuario encontrado com sucesso'})
  @ApiResponse({status:400,description:'dados ivalidos'})
  @ApiResponse({status:404,description:'usuario não encontrado'})
  @ApiResponse({status:500,description:'erro interno no servidor'})
  update(
    @Param('id') id: string,
    @Body() data: UpdateStartupDTO,
  ) {
    return this.startupService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({summary:'deletar um usuario por ID'})
  @ApiResponse({status:200,description:'usuario deletado com sucesso'})
  @ApiResponse({status:404,description:'usuario não encontrado'})
  @ApiResponse({status:500,description:'erro interno no servidor'})
  remove(@Param('id') id: string) {
    return this.startupService.remove(id);
  }
}
