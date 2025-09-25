import {
    Body,
    Controller,
    Post,
    Get,
    Query,
    UseGuards,
  } from '@nestjs/common';
  import { InvitationsService } from './invitations.service';
  import { SendInvitationDto } from './dto/sendInvitationsDTO';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { ApiBearerAuth } from '@nestjs/swagger';
import { GestorGuard } from 'src/auth/gestor-auth.guard';
import { CompleteInvitationsDto } from './completeInvitationsDto';


  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Controller('invitations')
  export class InvitationsController {
    constructor(private readonly invitationsService: InvitationsService) {}
  
    // Endpoint para enviar convite
    @Post()
    @UseGuards(GestorGuard)
    async sendInvitation(@Body() data: SendInvitationDto) {
      return this.invitationsService.sendInvitation(data);
    }
  
    // Endpoint para validar convite (frontend pode chamar antes de exibir formulário)
    @Get('validate')
    async validateInvitation(@Query('token') token: string) {
      return this.invitationsService.validateInvitation(token);
    }
  
    // Endpoint para completar convite e criar usuário
    @Post('complete')
    async completeInvitation(@Body() data: CompleteInvitationsDto,) {
      return this.invitationsService.completeInvitation(data);
    }
  }