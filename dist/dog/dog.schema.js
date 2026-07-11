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
Object.defineProperty(exports, "__esModule", { value: true });
exports.DogSchema = exports.Dog = exports.LocationDetailsSchema = exports.LocationDetails = void 0;
const mongoose_1 = require("@nestjs/mongoose");
let LocationDetails = class LocationDetails {
    lat;
    lng;
    name;
    visible;
};
exports.LocationDetails = LocationDetails;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], LocationDetails.prototype, "lat", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], LocationDetails.prototype, "lng", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], LocationDetails.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: true }),
    __metadata("design:type", Boolean)
], LocationDetails.prototype, "visible", void 0);
exports.LocationDetails = LocationDetails = __decorate([
    (0, mongoose_1.Schema)({ _id: false })
], LocationDetails);
exports.LocationDetailsSchema = mongoose_1.SchemaFactory.createForClass(LocationDetails);
let Dog = class Dog {
    name;
    breed;
    gender;
    vaccinated;
    status;
    personality;
    description;
    image;
    location;
};
exports.Dog = Dog;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Dog.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], Dog.prototype, "breed", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, enum: ['Male', 'Female'] }),
    __metadata("design:type", String)
], Dog.prototype, "gender", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, default: false }),
    __metadata("design:type", Boolean)
], Dog.prototype, "vaccinated", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, enum: ['friendly', 'wary', 'danger'] }),
    __metadata("design:type", String)
], Dog.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Dog.prototype, "personality", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], Dog.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Dog.prototype, "image", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: exports.LocationDetailsSchema, required: true }),
    __metadata("design:type", LocationDetails)
], Dog.prototype, "location", void 0);
exports.Dog = Dog = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Dog);
exports.DogSchema = mongoose_1.SchemaFactory.createForClass(Dog);
//# sourceMappingURL=dog.schema.js.map