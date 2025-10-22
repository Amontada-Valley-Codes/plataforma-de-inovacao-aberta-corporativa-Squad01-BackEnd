import { Injectable, Logger } from '@nestjs/common';
import { Resend } from 'resend';
import 'dotenv/config';

@Injectable()
export class MailService {
  private readonly resend: Resend;
  private readonly logger = new Logger(MailService.name);

  constructor() {
    // Inicializa o Resend com a sua chave de API do .env
    this.resend = new Resend(process.env.RESEND_API_KEY);
  }

  async sendInvitationEmail(to: string, token: string) {
    const frontendUrl = process.env.FRONTEND_INVITE_URL || 'http://localhost:3001/cadastro';
    const link = `${frontendUrl}?token=${token}`;

    try {
      // Usa o método do Resend para enviar o e-mail
      const { data, error } = await this.resend.emails.send({
        from: 'CO.INOVA <nao-responda@plataforma-inovacao.app.br>', // Seu e-mail verificado
        to,
        subject: 'Convite para registo',
        html: `
          <p>Foste convidado para te registares. Clica no link abaixo (válido por 24 horas):</p>
          <p><a href="${link}" style="color: #011677; font-weight: bold;">Finalizar cadastro</a></p>
          <p>Se não solicitaste este convite, ignora.</p>
        `,
      });

      // Tratamento de erro específico do Resend
      if (error) {
        this.logger.error('Falha ao enviar e-mail via Resend:', error);
        throw new Error(error.message);
      }

      this.logger.log(`Invitation email sent successfully, ID: ${data.id}`);
      return data;

    } catch (e) {
      this.logger.error('Ocorreu uma exceção ao enviar o e-mail:', e.message);
      throw e; // Lança o erro para a camada de serviço que chamou
    }
  }
}