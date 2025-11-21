"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DescartesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const descarte_entity_1 = require("./entities/descarte.entity");
const usuarios_service_1 = require("../usuarios/usuarios.service");
const pontos_descarte_service_1 = require("../pontos-descarte/pontos-descarte.service");
let DescartesService = class DescartesService {
    constructor(descarteRepository, usuariosService, pontosDescarteService) {
        this.descarteRepository = descarteRepository;
        this.usuariosService = usuariosService;
        this.pontosDescarteService = pontosDescarteService;
    }
    async create(createDescarteDto) {
        await this.usuariosService.findOne(createDescarteDto.usuarioId);
        await this.pontosDescarteService.findOne(createDescarteDto.pontoDescarteId);
        const descarte = this.descarteRepository.create({
            ...createDescarteDto,
            data: new Date(createDescarteDto.data),
        });
        return await this.descarteRepository.save(descarte);
    }
    async findAll(filters) {
        const queryBuilder = this.descarteRepository
            .createQueryBuilder('descarte')
            .leftJoinAndSelect('descarte.usuario', 'usuario')
            .leftJoinAndSelect('descarte.pontoDescarte', 'pontoDescarte');
        if (filters?.pontoDescarteId) {
            queryBuilder.andWhere('descarte.pontoDescarteId = :pontoDescarteId', {
                pontoDescarteId: filters.pontoDescarteId,
            });
        }
        if (filters?.tipoResiduo) {
            queryBuilder.andWhere('descarte.tipoResiduo = :tipoResiduo', {
                tipoResiduo: filters.tipoResiduo,
            });
        }
        if (filters?.dataInicio && filters?.dataFim) {
            queryBuilder.andWhere('descarte.data BETWEEN :dataInicio AND :dataFim', {
                dataInicio: filters.dataInicio,
                dataFim: filters.dataFim,
            });
        }
        else if (filters?.dataInicio) {
            queryBuilder.andWhere('descarte.data >= :dataInicio', {
                dataInicio: filters.dataInicio,
            });
        }
        else if (filters?.dataFim) {
            queryBuilder.andWhere('descarte.data <= :dataFim', {
                dataFim: filters.dataFim,
            });
        }
        if (filters?.nomeUsuario) {
            queryBuilder.andWhere('usuario.nome LIKE :nomeUsuario', {
                nomeUsuario: `%${filters.nomeUsuario}%`,
            });
        }
        return await queryBuilder.orderBy('descarte.data', 'DESC').getMany();
    }
    async findOne(id) {
        const descarte = await this.descarteRepository.findOne({
            where: { id },
            relations: ['usuario', 'pontoDescarte'],
        });
        if (!descarte) {
            throw new common_1.NotFoundException(`Descarte com ID ${id} não encontrado`);
        }
        return descarte;
    }
};
exports.DescartesService = DescartesService;
exports.DescartesService = DescartesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(descarte_entity_1.Descarte)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        usuarios_service_1.UsuariosService,
        pontos_descarte_service_1.PontosDescarteService])
], DescartesService);
//# sourceMappingURL=descartes.service.js.map