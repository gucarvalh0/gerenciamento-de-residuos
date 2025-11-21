"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DescartesModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const descartes_controller_1 = require("./descartes.controller");
const descartes_service_1 = require("./descartes.service");
const descarte_entity_1 = require("./entities/descarte.entity");
const usuarios_module_1 = require("../usuarios/usuarios.module");
const pontos_descarte_module_1 = require("../pontos-descarte/pontos-descarte.module");
let DescartesModule = class DescartesModule {
};
exports.DescartesModule = DescartesModule;
exports.DescartesModule = DescartesModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([descarte_entity_1.Descarte]),
            usuarios_module_1.UsuariosModule,
            pontos_descarte_module_1.PontosDescarteModule,
        ],
        controllers: [descartes_controller_1.DescartesController],
        providers: [descartes_service_1.DescartesService],
        exports: [descartes_service_1.DescartesService],
    })
], DescartesModule);
//# sourceMappingURL=descartes.module.js.map