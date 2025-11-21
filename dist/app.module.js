"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const pontos_descarte_module_1 = require("./pontos-descarte/pontos-descarte.module");
const usuarios_module_1 = require("./usuarios/usuarios.module");
const descartes_module_1 = require("./descartes/descartes.module");
const relatorio_module_1 = require("./relatorio/relatorio.module");
const ponto_descarte_entity_1 = require("./pontos-descarte/entities/ponto-descarte.entity");
const usuario_entity_1 = require("./usuarios/entities/usuario.entity");
const descarte_entity_1 = require("./descartes/entities/descarte.entity");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            typeorm_1.TypeOrmModule.forRoot({
                type: 'sqlite',
                database: process.env.DATABASE_NAME || 'waste_disposal.db',
                entities: [ponto_descarte_entity_1.PontoDescarte, usuario_entity_1.Usuario, descarte_entity_1.Descarte],
                synchronize: true,
                logging: false,
            }),
            pontos_descarte_module_1.PontosDescarteModule,
            usuarios_module_1.UsuariosModule,
            descartes_module_1.DescartesModule,
            relatorio_module_1.RelatorioModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map