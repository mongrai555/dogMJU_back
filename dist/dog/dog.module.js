"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DogModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const dog_controller_1 = require("./dog.controller");
const dog_service_1 = require("./dog.service");
const dog_schema_1 = require("./dog.schema");
let DogModule = class DogModule {
};
exports.DogModule = DogModule;
exports.DogModule = DogModule = __decorate([
    (0, common_1.Module)({
        imports: [mongoose_1.MongooseModule.forFeature([{ name: dog_schema_1.Dog.name, schema: dog_schema_1.DogSchema }])],
        controllers: [dog_controller_1.DogController],
        providers: [dog_service_1.DogService],
        exports: [dog_service_1.DogService, mongoose_1.MongooseModule],
    })
], DogModule);
//# sourceMappingURL=dog.module.js.map