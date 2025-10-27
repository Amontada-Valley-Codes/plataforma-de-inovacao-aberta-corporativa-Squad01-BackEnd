import { ForbiddenException, Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { Prisma } from '@prisma/client';
import { CreateUserDto } from '../auth/dto/createUserDTO';
import { hash } from 'bcryptjs';


@Injectable()
export class UserService {

    constructor(private prisma: PrismaService){}

    async create(dto: CreateUserDto) {
    const userExists = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (userExists) {
      throw new BadRequestException('O e-mail fornecido já está em uso.');
    }

    // 💡 INÍCIO DA CORREÇÃO
    // 1. Garanta que a senha seja sempre encriptada
    const hashedPassword = await hash(dto.password, 10);

    // 2. Construa o objeto de dados dinamicamente
    const data: Prisma.UserCreateInput = {
      name: dto.name,
      email: dto.email,
      password: hashedPassword, // Use sempre a senha encriptada
      role: dto.role,
    };

    // 3. Conecte a empresa ou startup APENAS se o ID for fornecido
    if (dto.companyId) {
      data.company = {
        connect: { id: dto.companyId },
      };
    } else if ((dto as any).startupId) {
      data.startup = {
        connect: { id: (dto as any).startupId },
      };
    }
    
    // 4. Crie o utilizador com o objeto de dados construído
    const user = await this.prisma.user.create({ data });

    // remove password before returning
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
    // 💡 FIM DA CORREÇÃO
  }

    async filterByCompany(companyId: string){
        const existing = await this.prisma.companies.findUnique({where: {id: companyId}})

        if(!existing){
            throw new NotFoundException(`nenhuma empresa encontrada com esse id: ${companyId} encontrado.`)
        }

        return await this.prisma.user.findMany({where: {companyId}})
    }

    async deleteUser(id: string){
        const existing = await this.prisma.user.findUnique({where: {id}})

        if(!existing){
            throw new NotFoundException(`nenhum usuário com esse id: ${id} encontrado.`)
        }

        await this.prisma.comments.deleteMany({where: {authorId: id}})
        await this.prisma.user.delete({where: {id}})

        return `Usário ${existing.name} deletado.`
    }

    async removeUserFromCompany(userId: string, companyId: string) {
        const user = await this.prisma.user.findUnique({ where: { id: userId } });

        if (!user) {
            throw new NotFoundException(`Usuário com ID ${userId} não encontrado.`);
        }

        if (user.companyId !== companyId) {
            throw new ForbiddenException('Você não tem permissão para remover este usuário desta empresa.');
        }

        await this.prisma.user.update({
            where: { id: userId },
            data: { companyId: null },
        });

        return `Usuário ${user.name} removido da empresa com sucesso.`;
    }

async update(id: string, updateUserDto: UpdateUserDto) {
    const userExists = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!userExists) {
      throw new NotFoundException(`Usuário com ID ${id} não encontrado.`);
    }

    if (updateUserDto.password) {
        updateUserDto.password = await hash(updateUserDto.password, 10);
    }

    return this.prisma.user.update({
      where: { id },
      data: updateUserDto,
    });
  }

}
