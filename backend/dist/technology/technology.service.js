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
exports.TechnologyService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const technology_schema_1 = require("./schemas/technology.schema");
let TechnologyService = class TechnologyService {
    constructor(technologyModel) {
        this.technologyModel = technologyModel;
    }
    async onModuleInit() {
        await this.initializeDefaultTechnologies();
    }
    async initializeDefaultTechnologies() {
        const count = await this.technologyModel.countDocuments();
        if (count === 0) {
            const defaultTechnologies = [
                { name: 'NestJS', order: 1, active: true, description: 'Framework de Node.js progresivo' },
                { name: 'NodeJS', order: 2, active: true, description: 'Runtime de JavaScript' },
                { name: 'Spring Boot', order: 3, active: true, description: 'Framework de Java' }
            ];
            await this.technologyModel.insertMany(defaultTechnologies);
            console.log('Tecnologías por defecto inicializadas');
        }
    }
    async findAll() {
        return this.technologyModel.find({ active: true }).sort({ order: 1 }).exec();
    }
    async findOne(id) {
        return this.technologyModel.findById(id).exec();
    }
    async create(technologyData) {
        const technology = new this.technologyModel(technologyData);
        return technology.save();
    }
    async update(id, technologyData) {
        return this.technologyModel.findByIdAndUpdate(id, technologyData, { new: true }).exec();
    }
    async remove(id) {
        await this.technologyModel.findByIdAndUpdate(id, { active: false }).exec();
    }
};
exports.TechnologyService = TechnologyService;
exports.TechnologyService = TechnologyService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(technology_schema_1.Technology.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], TechnologyService);
//# sourceMappingURL=technology.service.js.map