import { Test, TestingModule } from '@nestjs/testing';
import { StartupController } from './startup.controller';
import { StartupService } from './startup.service';
import { NotFoundException } from '@nestjs/common';
import { createStartupDTO } from './dto/create-startup.dto';
import { UpdateStartupDTO } from './dto/update-startup.dto';

describe('StartupController', () => {
  let controller: StartupController;
  let service: StartupService;

  const mockStartupService = {
    create: jest.fn().mockResolvedValue({ id: 1, name: 'Startup Criada' }),
    findAll: jest.fn().mockResolvedValue([{ id: 1, name: 'Startup Criada' }]),
    findOne: jest.fn().mockImplementation((id: string) => {
      
      const parsedId = Number(id);
      if (parsedId === 1) return { id: 1, name: 'Startup Criada' };
      throw new NotFoundException('Startup não encontrada');
    }),
    update: jest.fn().mockResolvedValue({ id: 1, name: 'Startup Atualizada' }),
    remove: jest.fn().mockResolvedValue({ id: 'string', name: 'String Deletada' }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StartupController],
      providers: [
        {
          provide: StartupService,
          useValue: mockStartupService,
        },
      ],
    }).compile();

    controller = module.get<StartupController>(StartupController);
    service = module.get<StartupService>(StartupService);
  });

  it('deve criar uma startup', async () => {
    const dto = {
      name: 'Startup Criada',
      cnpj: '00.000.000/0000-00',
      segment: 'TI',
      problem: 'Problema exemplo',
      technology: 'JS',
      stage: 'IDEACAO',
      location: 'Cidade Exemplo',
      founders: 'Fundador Exemplo',
      pitch: 'Pitch exemplo',
      links: '',
    };
    expect(await controller.create(dto)).toEqual({ id: 1, name: 'Startup Criada' });
  });

  it('deve listar todas startups', async () => {
    expect(await controller.findAll()).toEqual([{ id: String, name: 'Startup Criada' }]);
  });

  it('deve buscar uma startup por Id', async () => {
    expect(await controller.findOne('1')).toEqual({ id: Number, name: 'Startup Criada' });
  });

  it('deve atualizar uma startup', async () => {
    const updateDto = { name: 'Startup Atualizada' };
    const updatedStartup = { id: 1, name: 'Startup Atualizada' };
    expect(await controller.update('1', updateDto)).toEqual(updatedStartup);
  });

  it('deve remover uma startup por Id', async () => {
    const deletedStartup = { id: 'estring', name: 'String Deletada' };
    expect(await controller.remove('1')).toEqual(deletedStartup);
  });
});
