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
Object.defineProperty(exports, "__esModule", { value: true });
exports.PontoDescarte = exports.TipoLocal = void 0;
const typeorm_1 = require("typeorm");
var TipoLocal;
(function (TipoLocal) {
    TipoLocal["PUBLICO"] = "publico";
    TipoLocal["PRIVADO"] = "privado";
})(TipoLocal || (exports.TipoLocal = TipoLocal = {}));
let PontoDescarte = class PontoDescarte {
};
exports.PontoDescarte = PontoDescarte;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], PontoDescarte.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], PontoDescarte.prototype, "nome", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], PontoDescarte.prototype, "bairro", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'text',
        enum: TipoLocal,
    }),
    __metadata("design:type", String)
], PontoDescarte.prototype, "tipoLocal", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], PontoDescarte.prototype, "categoriaResiduos", void 0);
__decorate([
    (0, typeorm_1.Column)('decimal', { precision: 10, scale: 7 }),
    __metadata("design:type", Number)
], PontoDescarte.prototype, "latitude", void 0);
__decorate([
    (0, typeorm_1.Column)('decimal', { precision: 10, scale: 7 }),
    __metadata("design:type", Number)
], PontoDescarte.prototype, "longitude", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], PontoDescarte.prototype, "criadoEm", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], PontoDescarte.prototype, "atualizadoEm", void 0);
exports.PontoDescarte = PontoDescarte = __decorate([
    (0, typeorm_1.Entity)('pontos_descarte')
], PontoDescarte);
//# sourceMappingURL=ponto-descarte.entity.js.map