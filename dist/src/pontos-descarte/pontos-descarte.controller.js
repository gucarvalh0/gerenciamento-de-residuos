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
exports.PontosDescarteController = void 0;
const common_1 = require("@nestjs/common");
const pontos_descarte_service_1 = require("./pontos-descarte.service");
const create_ponto_descarte_dto_1 = require("./dto/create-ponto-descarte.dto");
let PontosDescarteController = class PontosDescarteController {
    constructor(pontosDescarteService) {
        this.pontosDescarteService = pontosDescarteService;
    }
    async create(createPontoDescarteDto) {
        return await this.pontosDescarteService.create(createPontoDescarteDto);
    }
    async findAll() {
        return await this.pontosDescarteService.findAll();
    }
    async findOne(id) {
        return await this.pontosDescarteService.findOne(id);
    }
};
exports.PontosDescarteController = PontosDescarteController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_ponto_descarte_dto_1.CreatePontoDescarteDto]),
    __metadata("design:returntype", Promise)
], PontosDescarteController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PontosDescarteController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], PontosDescarteController.prototype, "findOne", null);
exports.PontosDescarteController = PontosDescarteController = __decorate([
    (0, common_1.Controller)('pontos-descarte'),
    __metadata("design:paramtypes", [pontos_descarte_service_1.PontosDescarteService])
], PontosDescarteController);
//# sourceMappingURL=pontos-descarte.controller.js.map