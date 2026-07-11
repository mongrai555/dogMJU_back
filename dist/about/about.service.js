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
exports.AboutService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const about_schema_1 = require("./about.schema");
let AboutService = class AboutService {
    aboutModel;
    constructor(aboutModel) {
        this.aboutModel = aboutModel;
    }
    async getAbout() {
        let about = await this.aboutModel.findOne().exec();
        if (!about) {
            about = new this.aboutModel({
                description: 'เว็บไซต์ระบบข้อมูลและติดตามตำแหน่งสุนัขภายในมหาวิทยาลัยแม่โจ้ (MJU Dogs Point System) เพื่อความปลอดภัยและเป็นข้อมูลนำทางสำหรับนักศึกษา บุคลากร และบุคคลภายนอก',
                teamMembers: [
                    {
                        name: 'สมชาย รักดี',
                        role: 'ผู้พัฒนา Front-end / นักศึกษาคณะวิทยาศาสตร์ สาขาเทคโนโลยีสารสนเทศ',
                        studentId: '65012345678',
                        image: ''
                    },
                    {
                        name: 'สมหญิง ยินดี',
                        role: 'ผู้พัฒนา Back-end / นักศึกษาคณะวิทยาศาสตร์ สาขาเทคโนโลยีสารสนเทศ',
                        studentId: '65012345679',
                        image: ''
                    }
                ]
            });
            await about.save();
        }
        return about;
    }
    async updateAbout(updateAboutDto) {
        let about = await this.aboutModel.findOne().exec();
        if (!about) {
            about = new this.aboutModel(updateAboutDto);
        }
        else {
            about.description = updateAboutDto.description ?? about.description;
            if (updateAboutDto.teamMembers) {
                about.teamMembers = updateAboutDto.teamMembers;
            }
        }
        return about.save();
    }
};
exports.AboutService = AboutService;
exports.AboutService = AboutService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(about_schema_1.About.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], AboutService);
//# sourceMappingURL=about.service.js.map