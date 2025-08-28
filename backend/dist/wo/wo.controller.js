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
exports.WoController = void 0;
const common_1 = require("@nestjs/common");
const wo_service_1 = require("./wo.service");
const create_wo_dto_1 = require("./dto/create-wo.dto");
const update_wo_dto_1 = require("./dto/update-wo.dto");
const add_comment_dto_1 = require("./dto/add-comment.dto");
let WoController = class WoController {
    constructor(woService) {
        this.woService = woService;
    }
    create(createWoDto) {
        return this.woService.create(createWoDto);
    }
    findAll(query) {
        return this.woService.findAll(query);
    }
    getStats() {
        return this.woService.getStats();
    }
    findOne(id) {
        return this.woService.findOne(id);
    }
    update(id, updateWoDto) {
        return this.woService.update(id, updateWoDto);
    }
    remove(id) {
        return this.woService.remove(id);
    }
    addComment(id, addCommentDto) {
        return this.woService.addComment(id, addCommentDto);
    }
};
exports.WoController = WoController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_wo_dto_1.CreateWoDto]),
    __metadata("design:returntype", void 0)
], WoController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WoController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('stats'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], WoController.prototype, "getStats", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WoController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_wo_dto_1.UpdateWoDto]),
    __metadata("design:returntype", void 0)
], WoController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WoController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)(':id/comments'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, add_comment_dto_1.AddCommentDto]),
    __metadata("design:returntype", void 0)
], WoController.prototype, "addComment", null);
exports.WoController = WoController = __decorate([
    (0, common_1.Controller)('wo'),
    __metadata("design:paramtypes", [wo_service_1.WoService])
], WoController);
//# sourceMappingURL=wo.controller.js.map