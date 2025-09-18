import { Test, TestingModule } from "@nestjs/testing"
import { ChallengeController } from "./challenge.controller"
import { ChallengeService } from "./challenge.service"
import { CreateChallengeDTO } from "./dto/create-challenge.dto"
import { ComumGuard } from "../auth/comum-auth.guard"
import { AvaliadorGuard } from "../auth/avaliador-auth.guard"
import { GestorGuard } from "../auth/gestor-auth.guard"
import { RolesOrGuard } from "../auth/rolesOrGuard.guard"
import { ConflictException } from "@nestjs/common"
import { TypePublication } from "@prisma/client"
import { UpdateChallengeDTO } from "./dto/uptade-challenge.dto"

const mockService = {
    create: jest.fn(),
    findAllPaginated: jest.fn(),
    findByPublic: jest.fn(),
    findByRestricted: jest.fn(),
    findById: jest.fn(),
    update: jest.fn(),
    delete: jest.fn()
}

describe('Challenge Controller Test', () => {
    let controller: ChallengeController
    let service: ChallengeService

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [ChallengeController],
            providers: [
                {
                    provide: ChallengeService,
                    useValue: mockService
                },
                {
                    provide: ComumGuard,
                    useValue: true
                },
                {
                    provide: AvaliadorGuard,
                    useValue: true
                },
                {
                    provide: GestorGuard,
                    useValue: true
                },
                {
                    provide: RolesOrGuard,
                    useValue: true
                }
            ]
        }).compile()

        controller = module.get<ChallengeController>(ChallengeController)
        service = module.get<ChallengeService>(ChallengeService)
    })

    it('deve criar um desafio', async () => {
        const challenge: CreateChallengeDTO = {
            name: 'Automatização de Vacina',
            startDate: new Date('2025-09-01'),
            endDate: new Date('2025-09-05'),
            area: 'Tecnologia',
            description: 'Monitoramento das Vacinas da comunidade',
            status: 'PENDENTE',
            typePublication: 'RESTRITO'
        }
        const result = { id: '5', ...challenge }
        mockService.create.mockResolvedValue(result)
        expect(await controller.create(challenge)).toEqual(result)
        expect(mockService.create).toHaveBeenCalledWith(challenge)
    })

    it('deve listar todos os desafios paginados', async () => {
        const paginatedChallenges = [
            {
                id: '1',
                name: 'Desafio Público 1',
                startDate: new Date('2025-09-01'),
                endDate: new Date('2025-09-05'),
                area: 'Tecnologia',
                description: 'Descrição do desafio público 1',
                type: 'PUBLICO',
                status: 'PENDENTE'
            },
            {
                id: '2',
                name: 'Desafio Público 2',
                startDate: new Date('2025-10-01'),
                endDate: new Date('2025-10-05'),
                area: 'Educação',
                description: 'Descrição do desafio público 2',
                type: 'RESTRITO',
                status: 'ATIVO'
            }
        ]
        mockService.findAllPaginated.mockResolvedValue({
            data: paginatedChallenges,
            total: 1,
            page: 1,
            lastPage: 1
        })
        expect(await controller.findAllPaginated('1', '10')).toEqual({
            data: paginatedChallenges,
            total: 1,
            page: 1,
            lastPage: 1
        })
        expect(mockService.findAllPaginated).toHaveBeenCalledWith(1, 10)
    })

    it('deve listar todos os desafios públicos', async () => {
        const publicChallenges = [
            {
                id: '1',
                name: 'Desafio Público 1',
                startDate: new Date('2025-09-01'),
                endDate: new Date('2025-09-05'),
                area: 'Tecnologia',
                description: 'Descrição do desafio público 1',
                type: 'PUBLICO',
                status: 'PENDENTE'
            },
            {
                id: '2',
                name: 'Desafio Público 2',
                startDate: new Date('2025-10-01'),
                endDate: new Date('2025-10-05'),
                area: 'Educação',
                description: 'Descrição do desafio público 2',
                type: 'PUBLICO',
                status: 'ATIVO'
            }
        ]
        mockService.findByPublic.mockResolvedValue(publicChallenges)
        expect(await controller.findByPublic()).toEqual(publicChallenges)
        expect(mockService.findByPublic).toHaveBeenCalled()
    })

    it('deve listar todos os desafios restritos', async () => {
        const restrictedChallenges = [
            {
                id: '1',
                name: 'Desafio Público 1',
                startDate: new Date('2025-09-01'),
                endDate: new Date('2025-09-05'),
                area: 'Tecnologia',
                description: 'Descrição do desafio público 1',
                type: 'PUBLICO',
                status: 'PENDENTE'
            },
            {
                id: '2',
                name: 'Desafio Público 2',
                startDate: new Date('2025-10-01'),
                endDate: new Date('2025-10-05'),
                area: 'Educação',
                description: 'Descrição do desafio público 2',
                type: 'PUBLICO',
                status: 'ATIVO'
            }
        ]
        mockService.findByRestricted.mockResolvedValue(restrictedChallenges)
        expect(await controller.findByRestricted()).toEqual(restrictedChallenges)
        expect(mockService.findByRestricted).toHaveBeenCalled()
    })

    it('deve listar desafio por ID', async () => {
        const challenge = {
            id: '1',
            name: 'Automatização de Vacina',
            startDate: new Date('2025-09-01'),
            endDate: new Date('2025-09-05'),
            area: 'Tecnologia',
            description: 'Monitoramento das Vacinas da comunidade',
            status: 'PENDENTE',
            typePublication: 'RESTRITO'
        }
        mockService.findById.mockResolvedValue(challenge)
        expect(await controller.findById('1')).toEqual(challenge)
        expect(mockService.findById).toHaveBeenCalledWith('1')
    })

    it('deve lançar ConflictException se o desafio não for encontrado', async () => {
        mockService.findById.mockRejectedValue(new ConflictException())
        await expect(controller.findById('999')).rejects.toThrow(ConflictException)
        expect(mockService.findById).toHaveBeenCalledWith('999')
    })

    it('deve atualizar um desafio por ID', async () => {
        const DesafioAtualizado: UpdateChallengeDTO = {
            name: 'Automatização de Vacina',
            startDate: new Date('2025-09-01'),
            endDate: new Date('2025-09-05'),
            area: 'Tecnologia',
            description: 'Monitoramento das Vacinas da comunidade',
            status: 'PENDENTE',
            typePublication: TypePublication.RESTRITO
        }
        const updated = { id: '1', ...DesafioAtualizado }
        mockService.update.mockResolvedValue(updated)
        expect(await controller.update('1', DesafioAtualizado)).toEqual(updated)
        expect(mockService.update).toHaveBeenCalledWith('1', DesafioAtualizado)
    })

    it('deve lançar ConflictException ao atualizar desafio não existente', async () => {
        mockService.update.mockRejectedValue(new ConflictException())
        const updateData = {
            name: 'Automatização',
            startDate: new Date('2025-09-01'),
            endDate: new Date('2025-09-05'),
            area: 'Tecnologia',
            description: 'Monitoramento das Vacinas da comunidade',
            status: 'PENDENTE' as 'PENDENTE',
            typePublication: 'RESTRITO' as 'RESTRITO'
        }
        await expect(controller.update('999', updateData)).rejects.toThrow(ConflictException)
    })

    it('deve deletar um desafio por ID', async () => {
        const desafio = {
            id: '5',
            name: 'Automatização',
            startDate: new Date('2025-09-01'),
            endDate: new Date('2025-09-05'),
            area: 'Tecnologia',
            description: 'Monitoramento das Vacinas da comunidade',
            status: 'PENDENTE' as 'PENDENTE',
            typePublication: 'RESTRITO' as 'RESTRITO'
        }
        mockService.delete.mockResolvedValue(desafio)
        expect(await controller.delete('5')).toEqual(desafio)
        expect(mockService.delete).toHaveBeenCalledWith('5')
    })

    it('deve lançar ConflictException ao deletar desafio não existente', async () => {
        mockService.delete.mockRejectedValue(
            new ConflictException('Desafio não encontrado!')
        )
        await expect(service.delete('9999')).rejects.toThrow(ConflictException)
    })
})
