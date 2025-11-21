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
exports.Descarte = exports.TipoResiduo = void 0;
const typeorm_1 = require("typeorm");
const usuario_entity_1 = require("../../usuarios/entities/usuario.entity");
const ponto_descarte_entity_1 = require("../../pontos-descarte/entities/ponto-descarte.entity");
var TipoResiduo;
(function (TipoResiduo) {
    TipoResiduo["PLASTICO"] = "plastico";
    TipoResiduo["PAPEL"] = "papel";
    TipoResiduo["ORGANICO"] = "organico";
    TipoResiduo["ELETRONICO"] = "eletronico";
    TipoResiduo["VIDRO"] = "vidro";
    TipoResiduo["METAL"] = "metal";
})(TipoResiduo || (exports.TipoResiduo = TipoResiduo = {}));
let Descarte = class Descarte {
};
exports.Descarte = Descarte;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Descarte.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => usuario_entity_1.Usuario, { eager: true }),
    (0, typeorm_1.JoinColumn)({ name: 'usuarioId' }),
    __metadata("design:type", usuario_entity_1.Usuario)
], Descarte.prototype, "usuario", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Descarte.prototype, "usuarioId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => ponto_descarte_entity_1.PontoDescarte, { eager: true }),
    (0, typeorm_1.JoinColumn)({ name: 'pontoDescarteId' }),
    __metadata("design:type", ponto_descarte_entity_1.PontoDescarte)
], Descarte.prototype, "pontoDescarte", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Descarte.prototype, "pontoDescarteId", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'text',
        enum: TipoResiduo,
    }),
    __metadata("design:type", String)
], Descarte.prototype, "tipoResiduo", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", Date)
], Descarte.prototype, "data", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Descarte.prototype, "observacao", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Descarte.prototype, "criadoEm", void 0);
exports.Descarte = Descarte = __decorate([
    (0, typeorm_1.Entity)('descartes')
], Descarte);
//# sourceMappingURL=descarte.entity.js.map