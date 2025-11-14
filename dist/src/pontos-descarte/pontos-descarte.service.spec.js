"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const pontos_descarte_service_1 = require("./pontos-descarte.service");
const typeorm_1 = require("@nestjs/typeorm");
const ponto_descarte_entity_1 = require("./entities/ponto-descarte.entity");
describe('PontosDescarteService', () => {
    let service;
    let repository;
    const mockRepository = {
        create: jest.fn(),
        save: jest.fn(),
        find: jest.fn(),
        findOne: jest.fn(),
    };
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [
                pontos_descarte_service_1.PontosDescarteService,
                {
                    provide: (0, typeorm_1.getRepositoryToken)(ponto_descarte_entity_1.PontoDescarte),
                    useValue: mockRepository,
                },
            ],
        }).compile();
        service = module.get(pontos_descarte_service_1.PontosDescarteService);
        repository = module.get((0, typeorm_1.getRepositoryToken)(ponto_descarte_entity_1.PontoDescarte));
    });
    afterEach(() => {
        jest.clearAllMocks();
    });
    it('deve estar definido', () => {
        expect(service).toBeDefined();
    });
    describe('create', () => {
        it('deve criar um novo ponto de descarte', async () => {
            const createDto = {
                nome: 'Ponto Central',
                bairro: 'Centro',
                tipoLocal: ponto_descarte_entity_1.TipoLocal.PUBLICO,
                categoriaResiduos: 'Plástico, Papel',
                latitude: -23.5505,
                longitude: -46.6333,
            };
            const pontoMock = { id: 1, ...createDto };
            mockRepository.create.mockReturnValue(pontoMock);
            mockRepository.save.mockResolvedValue(pontoMock);
            const result = await service.create(createDto);
            expect(mockRepository.create).toHaveBeenCalledWith(createDto);
            expect(mockRepository.save).toHaveBeenCalledWith(pontoMock);
            expect(result).toEqual(pontoMock);
        });
    });
    describe('findAll', () => {
        it('deve retornar todos os pontos de descarte', async () => {
            const pontosMock = [
                { id: 1, nome: 'Ponto 1' },
                { id: 2, nome: 'Ponto 2' },
            ];
            mockRepository.find.mockResolvedValue(pontosMock);
            const result = await service.findAll();
            expect(mockRepository.find).toHaveBeenCalled();
            expect(result).toEqual(pontosMock);
        });
    });
    describe('findOne', () => {
        it('deve retornar um ponto de descarte por ID', async () => {
            const pontoMock = { id: 1, nome: 'Ponto 1' };
            mockRepository.findOne.mockResolvedValue(pontoMock);
            const result = await service.findOne(1);
            expect(mockRepository.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
            expect(result).toEqual(pontoMock);
        });
        it('deve lançar erro se ponto não for encontrado', async () => {
            mockRepository.findOne.mockResolvedValue(null);
            await expect(service.findOne(999)).rejects.toThrow('Ponto de descarte com ID 999 não encontrado');
        });
    });
});
//# sourceMappingURL=pontos-descarte.service.spec.js.map