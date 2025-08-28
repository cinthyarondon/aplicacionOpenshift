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
exports.StatusService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const status_schema_1 = require("./schemas/status.schema");
let StatusService = class StatusService {
    constructor(statusModel) {
        this.statusModel = statusModel;
    }
    async onModuleInit() {
        await this.initializeDefaultStatuses();
    }
    async initializeDefaultStatuses() {
        const count = await this.statusModel.countDocuments();
        if (count === 0) {
            const defaultStatuses = [
                {
                    name: 'Pendiente',
                    color: '#856404',
                    backgroundColor: '#fff3cd',
                    order: 1,
                    active: true,
                    description: 'Work Order en espera de ser procesada'
                },
                {
                    name: 'En curso',
                    color: '#0c5460',
                    backgroundColor: '#d1ecf1',
                    order: 2,
                    active: true,
                    description: 'Work Order siendo procesada actualmente'
                },
                {
                    name: 'Finalizado',
                    color: '#155724',
                    backgroundColor: '#d4edda',
                    order: 3,
                    active: true,
                    description: 'Work Order completada exitosamente'
                },
                {
                    name: 'Terminado con excepciones',
                    color: '#721c24',
                    backgroundColor: '#f8d7da',
                    order: 4,
                    active: true,
                    description: 'Work Order completada pero con observaciones'
                },
                {
                    name: 'Cancelado',
                    color: '#721c24',
                    backgroundColor: '#f8d7da',
                    order: 5,
                    active: true,
                    description: 'Work Order cancelada'
                }
            ];
            await this.statusModel.insertMany(defaultStatuses);
            console.log('Estados por defecto inicializados');
        }
    }
    async findAll() {
        return this.statusModel.find({ active: true }).sort({ order: 1 }).exec();
    }
    async findOne(id) {
        return this.statusModel.findById(id).exec();
    }
    async create(statusData) {
        const status = new this.statusModel(statusData);
        return status.save();
    }
    async update(id, statusData) {
        return this.statusModel.findByIdAndUpdate(id, statusData, { new: true }).exec();
    }
    async remove(id) {
        await this.statusModel.findByIdAndUpdate(id, { active: false }).exec();
    }
};
exports.StatusService = StatusService;
exports.StatusService = StatusService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(status_schema_1.Status.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], StatusService);
//# sourceMappingURL=status.service.js.map