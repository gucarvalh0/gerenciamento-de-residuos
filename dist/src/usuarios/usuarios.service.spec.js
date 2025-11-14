"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const usuarios_service_1 = require("./usuarios.service");
const typeorm_1 = require("@nestjs/typeorm");
const usuario_entity_1 = require("./entities/usuario.entity");
describe('UsuariosService', () => {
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
                usuarios_service_1.UsuariosService,
                {
                    provide: (0, typeorm_1.getRepositoryToken)(usuario_entity_1.Usuario),
                    useValue: mockRepository,
                },
            ],
        }).compile();
        service = module.get(usuarios_service_1.UsuariosService);
        repository = module.get((0, typeorm_1.getRepositoryToken)(usuario_entity_1.Usuario));
    });
    afterEach(() => {
        jest.clearAllMocks();
    });
    it('deve estar definido', () => {
        expect(service).toBeDefined();
    });
    describe('create', () => {
        it('deve criar um novo usuário', async () => {
            const createDto = {
                nome: 'João Silva',
                email: 'joao@example.com',
            };
            const usuarioMock = { id: 1, ...createDto };
            mockRepository.findOne.mockResolvedValue(null);
            mockRepository.create.mockReturnValue(usuarioMock);
            mockRepository.save.mockResolvedValue(usuarioMock);
            const result = await service.create(createDto);
            expect(mockRepository.create).toHaveBeenCalledWith(createDto);
            expect(mockRepository.save).toHaveBeenCalledWith(usuarioMock);
            expect(result).toEqual(usuarioMock);
        });
        it('deve lançar erro se usuário já existir', async () => {
            const createDto = {
                nome: 'João Silva',
                email: 'joao@example.com',
            };
            mockRepository.findOne.mockResolvedValue({ id: 1, ...createDto });
            await expect(service.create(createDto)).rejects.toThrow('Usuário com este nome já existe');
        });
    });
    describe('findAll', () => {
        it('deve retornar todos os usuários', async () => {
            const usuariosMock = [
                { id: 1, nome: 'João' },
                { id: 2, nome: 'Maria' },
            ];
            mockRepository.find.mockResolvedValue(usuariosMock);
            const result = await service.findAll();
            expect(mockRepository.find).toHaveBeenCalled();
            expect(result).toEqual(usuariosMock);
        });
    });
});
//# sourceMappingURL=usuarios.service.spec.js.map