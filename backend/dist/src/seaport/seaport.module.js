"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeaportModule = void 0;
const common_1 = require("@nestjs/common");
const seaport_service_1 = require("./seaport.service");
const seaport_resolver_1 = require("./seaport.resolver");
const prisma_service_1 = require("../prisma.service");
let SeaportModule = class SeaportModule {
};
exports.SeaportModule = SeaportModule;
exports.SeaportModule = SeaportModule = __decorate([
    (0, common_1.Module)({
        providers: [seaport_service_1.SeaportService, seaport_resolver_1.SeaportResolver, prisma_service_1.PrismaService],
        exports: [seaport_service_1.SeaportService],
    })
], SeaportModule);
//# sourceMappingURL=seaport.module.js.map