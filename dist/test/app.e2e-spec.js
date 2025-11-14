"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const common_1 = require("@nestjs/common");
const request = require("supertest");
const app_module_1 = require("./../src/app.module");
describe('API E2E Tests', () => {
    let app;
    beforeAll(async () => {
        const moduleFixture = await testing_1.Test.createTestingModule({
            imports: [app_module_1.AppModule],
        }).compile();
        app = moduleFixture.createNestApplication();
        app.useGlobalPipes(new common_1.ValidationPipe({
            whitelist: true,
            forbidNonWhitelisted: true,
            transform: true,
        }));
        await app.init();
    });
    afterAll(async () => {
        await app.close();
    });
    describe('Pontos de Descarte', () => {
        it('POST /pontos-descarte - deve criar um ponto de descarte', () => {
            return request(app.getHttpServer())
                .post('/pontos-descarte')
                .send({
                nome: 'Ponto Central',
                bairro: 'Centro',
                tipoLocal: 'publico',
                categoriaResiduos: 'Plástico, Papel',
                latitude: -23.5505,
                longitude: -46.6333,
            })
                .expect(201)
                .expect((res) => {
                expect(res.body).toHaveProperty('id');
                expect(res.body.nome).toBe('Ponto Central');
            });
        });
        it('GET /pontos-descarte - deve listar todos os pontos', () => {
            return request(app.getHttpServer())
                .get('/pontos-descarte')
                .expect(200)
                .expect((res) => {
                expect(Array.isArray(res.body)).toBe(true);
            });
        });
    });
    describe('Usuários', () => {
        it('POST /usuarios - deve criar um usuário', () => {
            return request(app.getHttpServer())
                .post('/usuarios')
                .send({
                nome: 'João Silva',
                email: 'joao@example.com',
            })
                .expect(201)
                .expect((res) => {
                expect(res.body).toHaveProperty('id');
                expect(res.body.nome).toBe('João Silva');
            });
        });
        it('GET /usuarios - deve listar todos os usuários', () => {
            return request(app.getHttpServer())
                .get('/usuarios')
                .expect(200)
                .expect((res) => {
                expect(Array.isArray(res.body)).toBe(true);
            });
        });
    });
    describe('Relatório', () => {
        it('GET /relatorio - deve retornar estatísticas', () => {
            return request(app.getHttpServer())
                .get('/relatorio')
                .expect(200)
                .expect((res) => {
                expect(res.body).toHaveProperty('numeroTotalUsuarios');
                expect(res.body).toHaveProperty('totalPontosDescarte');
                expect(res.body).toHaveProperty('mediaDescartesPorDia');
            });
        });
    });
});
//# sourceMappingURL=app.e2e-spec.js.map