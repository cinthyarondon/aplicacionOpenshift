"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalystModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const analyst_service_1 = require("./analyst.service");
const analyst_controller_1 = require("./analyst.controller");
const analyst_schema_1 = require("./schemas/analyst.schema");
let AnalystModule = class AnalystModule {
};
exports.AnalystModule = AnalystModule;
exports.AnalystModule = AnalystModule = __decorate([
    (0, common_1.Module)({
        imports: [mongoose_1.MongooseModule.forFeature([{ name: analyst_schema_1.Analyst.name, schema: analyst_schema_1.AnalystSchema }])],
        controllers: [analyst_controller_1.AnalystController],
        providers: [analyst_service_1.AnalystService],
        exports: [analyst_service_1.AnalystService],
    })
], AnalystModule);
//# sourceMappingURL=analyst.module.js.map