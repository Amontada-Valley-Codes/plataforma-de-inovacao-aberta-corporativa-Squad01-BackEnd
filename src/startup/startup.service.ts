import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { $Enums, Prisma } from '@prisma/client';
import { AnyFilesInterceptor } from '@nestjs/platform-express';
import { createStartupDTO } from './dto/create-startup.dto';
import { UpdateStartupDTO } from './dto/update-startup.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class StartupService {
  constructor(private prisma: PrismaService) { }

  async create(data: createStartupDTO) {
    const startupExists = await this.prisma.startup.findUnique({
      where: { cnpj: data.cnpj },
    });

    if (startupExists) {
      throw new ConflictException('CNPJ já cadastrado');
    }

    const userExists = await this.prisma.user.findUnique({where: { email: data.emailUser }});
    if (userExists) {
      throw new ConflictException('Email de usuário já cadastrado');
    }

    await this.prisma.startup.create({ data: {
      name: data.name,
      cnpj: data.cnpj,
      segment: data.segment,
      problem: data.problem,
      technology: data.technology,
      stage: data.stage,
      location: data.location,
      founders: data.founders,
      pitch: data.pitch,
      links: data.links
      }
    });

    const startup = await this.prisma.startup.findUnique({ where: { cnpj: data.cnpj } }) as any
    if (!startup) {
      throw new ConflictException('Startup não encontrada após criação');
    }
    
    const hash = await bcrypt.hash(data.passwordUser, 10)

    const createUser = await this.prisma.user.create({data: {
      name: data.nameUser,
      email: data.emailUser,
      password: hash,
      startupId: startup.id,
      role: 'STARTUP'
    }});

    return { message: 'Startup criada com sucesso', startup , createUser  };
  }


  async findAll() {
    return this.prisma.startup.findMany();

  }

  async findOne(id: string) {
    const startup = await this.prisma.startup.findUnique({ where: { id } });

    if (!startup) {
      throw new ConflictException('Startup não encontrada');
    }

    return startup;
  }

  async findByTecnology(tecnology: string) {
    try {
      const startups = await this.prisma.startup.findMany({
        where: { 
          technology: {
            contains: tecnology,
            mode: 'insensitive'
          }
          
        }
      })
      return startups
    } catch {
      throw new NotFoundException(`Startups não encontradas ou não existentes`)
    }
  }

  async findBySegment(segment: string) {
    try {
      const startups = await this.prisma.startup.findMany({
        where: {
          segment: {
            contains: segment,
            mode: 'insensitive'
          }
        }
      })
      return startups
    } catch {
      throw new NotFoundException(`Startups não encontradas ou não existentes`)
    }
  }

  async findByProblem(problem: string){
    try {
      const startups = await this.prisma.startup.findMany({
        where: {
          problem: {
            contains: problem,
            mode: 'insensitive'
          }
        }
      })
      return startups
    } catch {
      throw new NotFoundException(`Startups não encontradas ou não existentes`)
    }
  }

  async update(id: string, data: UpdateStartupDTO) {
    const startup = await this.prisma.startup.findUnique({ where: { id } });

    if (!startup) {
      throw new ConflictException('Startup não encontrada');
    }

    return this.prisma.startup.update({
      where: { id },
      data,
    });
  }

  async remove(id: string) {
    try {
      return this.prisma.startup.delete({
        where: { id }
      });
    } catch {
      throw new ConflictException('Startup não encontrada');
    }
  }
}
