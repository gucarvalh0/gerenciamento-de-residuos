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
exports.RelatorioService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const descarte_entity_1 = require("../descartes/entities/descarte.entity");
const ponto_descarte_entity_1 = require("../pontos-descarte/entities/ponto-descarte.entity");
const usuario_entity_1 = require("../usuarios/entities/usuario.entity");
let RelatorioService = class RelatorioService {
    constructor(descarteRepository, pontoDescarteRepository, usuarioRepository) {
        this.descarteRepository = descarteRepository;
        this.pontoDescarteRepository = pontoDescarteRepository;
        this.usuarioRepository = usuarioRepository;
    }
    async getRelatorio() {
        const numeroTotalUsuarios = await this.usuarioRepository.count();
        const totalPontosDescarte = await this.pontoDescarteRepository.count();
        const totalDescartes = await this.descarteRepository.count();
        const localMaisRegistros = await this.descarteRepository
            .createQueryBuilder('descarte')
            .select('pontoDescarte.nome', 'nome')
            .addSelect('pontoDescarte.bairro', 'bairro')
            .addSelect('COUNT(descarte.id)', 'totalRegistros')
            .leftJoin('descarte.pontoDescarte', 'pontoDescarte')
            .groupBy('descarte.pontoDescarteId')
            .addGroupBy('pontoDescarte.nome')
            .addGroupBy('pontoDescarte.bairro')
            .orderBy('COUNT(descarte.id)', 'DESC')
            .limit(1)
            .getRawOne();
        const tipoMaisFrequente = await this.descarteRepository
            .createQueryBuilder('descarte')
            .select('descarte.tipoResiduo', 'tipo')
            .addSelect('COUNT(descarte.id)', 'quantidade')
            .groupBy('descarte.tipoResiduo')
            .orderBy('COUNT(descarte.id)', 'DESC')
            .limit(1)
            .getRawOne();
        const trintaDiasAtras = new Date();
        trintaDiasAtras.setDate(trintaDiasAtras.getDate() - 30);
        const descartesUltimos30Dias = await this.descarteRepository
            .createQueryBuilder('descarte')
            .where('descarte.data >= :dataInicio', { dataInicio: trintaDiasAtras })
            .getCount();
        const mediaDescartesPorDia = descartesUltimos30Dias / 30;
        const sessentaDiasAtras = new Date();
        sessentaDiasAtras.setDate(sessentaDiasAtras.getDate() - 60);
        const descartesMesAnterior = await this.descarteRepository
            .createQueryBuilder('descarte')
            .where('descarte.data >= :dataInicio', { dataInicio: sessentaDiasAtras })
            .andWhere('descarte.data < :dataFim', { dataFim: trintaDiasAtras })
            .getCount();
        let percentualCrescimento = 0;
        if (descartesMesAnterior > 0) {
            percentualCrescimento =
                ((descartesUltimos30Dias - descartesMesAnterior) / descartesMesAnterior) * 100;
        }
        const descartesPorTipo = await this.descarteRepository
            .createQueryBuilder('descarte')
            .select('descarte.tipoResiduo', 'tipo')
            .addSelect('COUNT(descarte.id)', 'quantidade')
            .groupBy('descarte.tipoResiduo')
            .orderBy('COUNT(descarte.id)', 'DESC')
            .getRawMany();
        const descartesPorLocal = await this.descarteRepository
            .createQueryBuilder('descarte')
            .select('pontoDescarte.nome', 'local')
            .addSelect('COUNT(descarte.id)', 'quantidade')
            .leftJoin('descarte.pontoDescarte', 'pontoDescarte')
            .groupBy('descarte.pontoDescarteId')
            .addGroupBy('pontoDescarte.nome')
            .orderBy('COUNT(descarte.id)', 'DESC')
            .limit(10)
            .getRawMany();
        return {
            localComMaisRegistros: {
                nome: localMaisRegistros?.nome || 'N/A',
                bairro: localMaisRegistros?.bairro || 'N/A',
                totalRegistros: parseInt(localMaisRegistros?.totalRegistros || '0'),
            },
            tipoResiduoMaisFrequente: {
                tipo: tipoMaisFrequente?.tipo || 'N/A',
                quantidade: parseInt(tipoMaisFrequente?.quantidade || '0'),
            },
            mediaDescartesPorDia: parseFloat(mediaDescartesPorDia.toFixed(2)),
            numeroTotalUsuarios,
            totalPontosDescarte,
            percentualCrescimento: parseFloat(percentualCrescimento.toFixed(2)),
            totalDescartes,
            descartesPorTipo: descartesPorTipo.map(d => ({
                tipo: d.tipo,
                quantidade: parseInt(d.quantidade),
            })),
            descartesPorLocal: descartesPorLocal.map(d => ({
                local: d.local,
                quantidade: parseInt(d.quantidade),
            })),
        };
    }
};
exports.RelatorioService = RelatorioService;
exports.RelatorioService = RelatorioService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(descarte_entity_1.Descarte)),
    __param(1, (0, typeorm_1.InjectRepository)(ponto_descarte_entity_1.PontoDescarte)),
    __param(2, (0, typeorm_1.InjectRepository)(usuario_entity_1.Usuario)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], RelatorioService);
//# sourceMappingURL=relatorio.service.js.map