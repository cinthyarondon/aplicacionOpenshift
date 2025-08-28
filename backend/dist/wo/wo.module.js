"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WoModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const wo_service_1 = require("./wo.service");
const wo_controller_1 = require("./wo.controller");
const wo_schema_1 = require("./schemas/wo.schema");
let WoModule = class WoModule {
};
exports.WoModule = WoModule;
exports.WoModule = WoModule = __decorate([
    (0, common_1.Module)({
        imports: [mongoose_1.MongooseModule.forFeature([{ name: wo_schema_1.Wo.name, schema: wo_schema_1.WoSchema }])],
        controllers: [wo_controller_1.WoController],
        providers: [wo_service_1.WoService],
    })
], WoModule);
//# sourceMappingURL=wo.module.js.map