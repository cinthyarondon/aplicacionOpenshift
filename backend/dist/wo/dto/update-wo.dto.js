"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateWoDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_wo_dto_1 = require("./create-wo.dto");
class UpdateWoDto extends (0, mapped_types_1.PartialType)(create_wo_dto_1.CreateWoDto) {
}
exports.UpdateWoDto = UpdateWoDto;
//# sourceMappingURL=update-wo.dto.js.map