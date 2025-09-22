import { Test } from "@nestjs/testing";
import { PrismaService } from "../prisma/prisma.service";       
import { StartupService } from "./startup.service";
import { Module, NotFoundException } from "@nestjs/common";
import { StageStartup } from "@prisma/client";
import { createStartupDTO } from "./dto/create-startup.dto";
import { UpdateStartupDTO } from "./dto/update-startup.dto";

const mockPrismaService = {
    startup: {
        create: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
    },
};

describe("StartupService", () => {
    let service: StartupService;
    let prisma: PrismaService;
    const mockStartup = {
        id: "string",
        name: 'Xplora',
        cnpj: '00.000.000/0000-00',
        segment: 'TI',
        problem: 'Falta de serviço',
        technology: 'JS',
        stage: StageStartup.IDEACAO,
        location: 'Sobral', 
        founders: 'Felipe',
        pitch: 'Pitch da startup',
        links: "",

    };

    beforeEach(async () => {
        const module = await Test.createTestingModule({
            providers: [StartupService, PrismaService],
        }).compile();
        service = module.get<StartupService>(StartupService);
        prisma = module.get<PrismaService>(PrismaService);
        jest.clearAllMocks();
    });

    it("deve ser criada uma startup", async () => {
        const createStartupDTO: createStartupDTO = {
            name: 'Xplora',
            cnpj: '00.000.000/0000-00',
            segment: 'TI',
            problem: 'Falta de serviço',
            technology: 'JS',
            stage: StageStartup.IDEACAO,
            location: 'Sobral',
            founders: 'Felipe',
            pitch: 'Pitch da startup',
            links: "",
            createdAt: new Date('2024-01-01T00:00:00.000Z')
        };
        const result = { 
            
            ...createStartupDTO,  
        };

        mockPrismaService.startup.create.mockResolvedValueOnce({id: 'mocked-id', result} as any);

        const createdStartup = await service.create(createStartupDTO);
        
        expect(createdStartup).toMatchObject(result);
        expect(mockPrismaService.startup.create).toHaveBeenCalledWith({ data: createStartupDTO });
    });

    it("deve listar todas as startups", async () => {
        const startups = [mockStartup];
        jest.spyOn(prisma.startup, 'findMany').mockResolvedValueOnce(startups as any);
        const result = await service.findAll();
        expect(result).toEqual(startups);


    });
    it("deve buscar uma startup pelo ID", async () => {
        jest.spyOn(prisma.startup, 'findUnique').mockResolvedValueOnce(mockStartup as any);
        const result = await service.findOne('1');
        expect(result).toEqual(mockStartup);
    });

    it("deve lançar NotFoundException se a startup não for encontrada", async () => {
        jest.spyOn(prisma.startup, 'findUnique').mockResolvedValueOnce(null);
        await expect(service.findOne('999')).rejects.toThrow(NotFoundException);
    });
    it("deve atualizar uma startup", async () => {
        const updateStartupDTO: UpdateStartupDTO = {
            name: 'Xplora Updated',
            cnpj: '00.000.000/0000-00',
            segment: 'TI', 
            problem: 'Falta de serviço',
        };
        const mockStartupService = {
  update: jest.fn().mockResolvedValue({ id: 1, name: 'Startup Atualizada' }),

};

    });
    it("deve remover uma startup", async () => {
        jest.spyOn(prisma.startup, 'delete').mockResolvedValueOnce(mockStartup as any);
        const result = await service.remove('1');
        expect(result).toEqual(mockStartup);
    });
    const mockStartupService = {                                                            
  remove: jest.fn().mockResolvedValue({ id: "estring", name: 'String Deletada' }),

};

})