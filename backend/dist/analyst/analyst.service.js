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
exports.AnalystService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const analyst_schema_1 = require("./schemas/analyst.schema");
let AnalystService = class AnalystService {
    constructor(analystModel) {
        this.analystModel = analystModel;
    }
    async onModuleInit() {
        await this.initializeDefaultAnalysts();
    }
    async initializeDefaultAnalysts() {
        const count = await this.analystModel.countDocuments();
        if (count === 0) {
            const defaultAnalysts = [
                { name: 'Cesar Carreño', order: 1, active: true },
                { name: 'Cinthya Rondon', order: 2, active: true },
                { name: 'David Mejia', order: 3, active: true },
                { name: 'Jeferson Jimenez', order: 4, active: true },
                { name: 'Juan Manuel Diaz', order: 5, active: true },
                { name: 'Lina Ticora', order: 6, active: true },
                { name: 'Oscar Moya', order: 7, active: true },
                { name: 'Yuly Hernandez', order: 8, active: true }
            ];
            await this.analystModel.insertMany(defaultAnalysts);
            console.log('Analistas por defecto inicializados');
        }
    }
    async findAll() {
        return this.analystModel.find({ active: true }).sort({ order: 1 }).exec();
    }
    async findOne(id) {
        return this.analystModel.findById(id).exec();
    }
    async create(analystData) {
        const analyst = new this.analystModel(analystData);
        return analyst.save();
    }
    async update(id, analystData) {
        return this.analystModel.findByIdAndUpdate(id, analystData, { new: true }).exec();
    }
    async remove(id) {
        await this.analystModel.findByIdAndUpdate(id, { active: false }).exec();
    }
};
exports.AnalystService = AnalystService;
exports.AnalystService = AnalystService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(analyst_schema_1.Analyst.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], AnalystService);
//# sourceMappingURL=analyst.service.js.map