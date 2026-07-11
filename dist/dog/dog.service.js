"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DogService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const dog_schema_1 = require("./dog.schema");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
let DogService = class DogService {
    dogModel;
    constructor(dogModel) {
        this.dogModel = dogModel;
    }
    async findAll(query) {
        const filter = {};
        if (query) {
            if (query.status) {
                filter.status = query.status;
            }
            if (query.visible !== undefined) {
                filter['location.visible'] = query.visible === 'true' || query.visible === true;
            }
            if (query.search) {
                const regex = new RegExp(query.search, 'i');
                filter.$or = [{ name: regex }, { breed: regex }];
            }
        }
        return this.dogModel.find(filter).sort({ createdAt: -1 }).exec();
    }
    async findOne(id) {
        const dog = await this.dogModel.findById(id).exec();
        if (!dog) {
            throw new common_1.NotFoundException(`Dog with ID ${id} not found`);
        }
        return dog;
    }
    async create(createDogDto) {
        const newDog = new this.dogModel(createDogDto);
        return newDog.save();
    }
    async update(id, updateDogDto) {
        const updatedDog = await this.dogModel
            .findByIdAndUpdate(id, updateDogDto, { new: true })
            .exec();
        if (!updatedDog) {
            throw new common_1.NotFoundException(`Dog with ID ${id} not found`);
        }
        return updatedDog;
    }
    async delete(id) {
        const dog = await this.dogModel.findByIdAndDelete(id).exec();
        if (!dog) {
            throw new common_1.NotFoundException(`Dog with ID ${id} not found`);
        }
        if (dog.image && dog.image.startsWith('/public/uploads/')) {
            const filePath = path.join(process.cwd(), dog.image);
            if (fs.existsSync(filePath)) {
                try {
                    fs.unlinkSync(filePath);
                }
                catch (err) {
                    console.error(`Failed to delete image file ${filePath}:`, err);
                }
            }
        }
        return { deleted: true };
    }
    async toggleVisibility(id) {
        const dog = await this.findOne(id);
        dog.location.visible = !dog.location.visible;
        const updatedDog = await this.dogModel.findByIdAndUpdate(id, { $set: { 'location.visible': dog.location.visible } }, { new: true }).exec();
        if (!updatedDog) {
            throw new common_1.NotFoundException(`Dog with ID ${id} not found`);
        }
        return updatedDog;
    }
};
exports.DogService = DogService;
exports.DogService = DogService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(dog_schema_1.Dog.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], DogService);
//# sourceMappingURL=dog.service.js.map