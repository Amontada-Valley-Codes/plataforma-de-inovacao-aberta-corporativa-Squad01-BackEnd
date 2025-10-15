import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { IdeaService } from './idea.service';
import { PrismaService } from '../prisma/prisma.service';

const mockIdeas = [
  { id: 1, title: 'Idea 1', description: 'Desc 1', authorId: 1 },
  { id: 2, title: 'Idea 2', description: 'Desc 2', authorId: 2 },
];

const mockPrismaService = {
  idea: {
    create: jest.fn().mockImplementation(({ data }) => ({ id: 3, ...data })),
    findMany: jest.fn().mockResolvedValue(mockIdeas),
    findUnique: jest.fn().mockImplementation(({ where }) =>
      Promise.resolve(mockIdeas.find((i) => i.id === Number(where.id)) || null),
    ),
    update: jest.fn().mockImplementation(({ where, data }) => {
      const existing = mockIdeas.find((i) => i.id === Number(where.id));
      if (!existing) return Promise.resolve(null);
      return Promise.resolve({ ...existing, ...data });
    }),
    delete: jest.fn().mockImplementation(({ where }) => {
      const existing = mockIdeas.find((i) => i.id === Number(where.id));
      if (!existing) return Promise.resolve(null);
      return Promise.resolve(existing);
    }),
  },
};

describe('IdeaService (unit)', () => {
  let service: IdeaService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        IdeaService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    service = module.get<IdeaService>(IdeaService);
    prisma = module.get<PrismaService>(PrismaService);
    jest.clearAllMocks();
  });

  it('deve estar definido', () => {
    expect(service).toBeDefined();
  });

  it('deve criar uma nova ideia', async () => {
    const createDto = { title: 'Nova ideia', description: 'desc', authorId: 1 };
    const result = await service.create(createDto as any);

    expect(prisma.idea.create).toHaveBeenCalledWith({ data: createDto });
    expect(result).toMatchObject({ id: 3, ...createDto });
  });

  it('deve retornar todas as ideias', async () => {
    const result = await service.getAllIdeas();

    expect(prisma.idea.findMany).toHaveBeenCalled();
    expect(result).toEqual(mockIdeas);
  });

  it('deve retornar uma ideia pelo ID', async () => {
    const result = await service.getIdeaById('1');

    expect(prisma.idea.findUnique).toHaveBeenCalledWith({ where: { id: '1' } });
    expect(result).toEqual(mockIdeas[0]);
  });

  it('deve lançar NotFoundException se não encontrar a ideia', async () => {
    await expect(service.getIdeaById('999')).rejects.toBeInstanceOf(NotFoundException);
  });

  it('deve atualizar uma ideia existente', async () => {
    const updatedIdeaDto = { title: 'Atualizada' };
    const result = await service.update('1', updatedIdeaDto as any);

    expect(prisma.idea.update).toHaveBeenCalledWith({ where: { id: '1' }, data: updatedIdeaDto });
    expect(result).toMatchObject({ id: 1, title: 'Atualizada' });
  });

  it('deve lançar NotFoundException ao atualizar ideia inexistente', async () => {
    (prisma.idea.update as jest.Mock).mockResolvedValueOnce(null);

    await expect(service.update('999', { title: 'X' } as any)).rejects.toBeInstanceOf(NotFoundException);
  });

  it('deve deletar uma ideia', async () => {
    const result = await service.delete('1');

    expect(prisma.idea.delete).toHaveBeenCalledWith({ where: { id: '1' } });
    expect(result).toEqual(mockIdeas[0]);
  });

  it('deve lançar NotFoundException ao deletar ideia inexistente', async () => {
    (prisma.idea.delete as jest.Mock).mockResolvedValueOnce(null);

    await expect(service.delete('999')).rejects.toBeInstanceOf(NotFoundException);
  });

  afterAll(async () => {
    jest.clearAllMocks();
  });
});
