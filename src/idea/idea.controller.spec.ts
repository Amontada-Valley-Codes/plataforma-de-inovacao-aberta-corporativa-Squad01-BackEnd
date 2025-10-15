import { Test, TestingModule } from '@nestjs/testing';
import { IdeaController } from './idea.controller';
import { IdeaService } from './idea.service';
import { NotFoundException } from '@nestjs/common';
import { Priority, Stage } from '@prisma/client';
import { GestorGuard } from '../auth/gestor-auth.guard';
import { AvaliadorGuard } from '../auth/avaliador-auth.guard';
import { ComumGuard } from '../auth/comum-auth.guard';
import { AdminGuard } from '../auth/admin.guard';
import { RolesOrGuard } from '../auth/rolesOrGuard.guard';

const mockIdeas = [
  { id: '1', title: 'Idea 1', description: 'Desc 1', authorId: '1' },
  { id: '2', title: 'Idea 2', description: 'Desc 2', authorId: '2' },
];

describe('IdeaController', () => {
  let controller: IdeaController;
  let service: IdeaService;

  beforeEach(async () => {
    const mockIdeaService = {
      getAllIdeas: jest.fn(() => Promise.resolve(mockIdeas)),
      getIdeaById: jest.fn((id: string) => {
        const idea = mockIdeas.find(i => i.id === id);
        if (!idea) return Promise.reject(new NotFoundException(`Idea ${id} not found`));
        return Promise.resolve(idea);
      }),
      create: jest.fn(dto => Promise.resolve({ id: '3', votes: 0, ...dto })),
      update: jest.fn((id: string, dto) => {
        const idea = mockIdeas.find(i => i.id === id);
        if (!idea) throw new NotFoundException(`Idea ${id} not found`);
        return Promise.resolve({ ...idea, ...dto });
      }),
      delete: jest.fn((id: string) => {
        const idea = mockIdeas.find(i => i.id === id);
        if (!idea) throw new NotFoundException(`Idea ${id} not found`);
        return Promise.resolve(idea);
      }),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [IdeaController],
      providers: [
        { provide: IdeaService, useValue: mockIdeaService },
        { provide: GestorGuard, useValue: true },
        { provide: AvaliadorGuard, useValue: true },
        { provide: ComumGuard, useValue: true },
        { provide: AdminGuard, useValue: true },
        { provide: RolesOrGuard, useValue: true },
      ],
    }).compile();

    controller = module.get<IdeaController>(IdeaController);
    service = module.get<IdeaService>(IdeaService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return all ideas', async () => {
    const ideas = await controller.getAllIdea();
    expect(ideas).toEqual(mockIdeas);
  });

  it('should return one idea by id', async () => {
    const idea = await controller.getIdeaById('1');
    expect(idea).toEqual(mockIdeas[0]);
  });

  it('should throw NotFoundException if idea not found', async () => {
    await expect(controller.getIdeaById('999')).rejects.toThrow(NotFoundException);
  });

  it('should create a new idea', async () => {
    const dto = {
      title: 'New Idea',
      description: 'Desc',
      authorId: '3',
      stage: Stage.GERACAO,
      priority: Priority.BAIXA,
      companyId: '2',
      challengeId: '2',
    };
    const newIdea = await controller.create(dto);
    expect(newIdea).toEqual({ id: '3', votes: 0, ...dto });
  });

  it('should update an existing idea', async () => {
    const dto = { title: 'Updated Idea' };
    const updatedIdea = await controller.update('1', dto);
    expect(updatedIdea.title).toBe('Updated Idea');
  });

  it('should remove an idea', async () => {
    const removedIdea = await controller.delete('1');
    expect(removedIdea).toEqual(mockIdeas[0]);
  });
});
