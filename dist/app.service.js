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
exports.AppService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const dog_schema_1 = require("./dog/dog.schema");
const news_schema_1 = require("./news/news.schema");
const about_schema_1 = require("./about/about.schema");
let AppService = class AppService {
    dogModel;
    newsModel;
    aboutModel;
    constructor(dogModel, newsModel, aboutModel) {
        this.dogModel = dogModel;
        this.newsModel = newsModel;
        this.aboutModel = aboutModel;
    }
    getHello() {
        return 'MJU Dogs Point API is running! Access /seed to populate the database.';
    }
    async seed() {
        await this.dogModel.deleteMany({});
        await this.newsModel.deleteMany({});
        await this.aboutModel.deleteMany({});
        const dogs = [
            {
                name: 'Duma',
                breed: 'Mixed Breed',
                gender: 'Male',
                vaccinated: true,
                status: 'friendly',
                personality: 'Loves being around students.',
                description: 'มักชอบนอนใต้ร่มไม้หน้าหอสมุด เล่นกับคนง่าย เชื่องมาก ได้รับการฉีดวัคซีนประจำปีเรียบร้อย',
                image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=500',
                location: {
                    lat: 18.895318,
                    lng: 99.014299,
                    name: 'หน้าสำนักหอสมุด มหาวิทยาลัยแม่โจ้',
                    visible: true,
                },
            },
            {
                name: 'Tua Lek',
                breed: 'Mixed Breed',
                gender: 'Female',
                vaccinated: true,
                status: 'wary',
                personality: 'Shy around strangers, keep distance.',
                description: 'ไม่ก้าวร้าวแต่ขี้กลัว มักแอบนอนใต้อาคารพัฒนาวิสัยทัศน์ อย่าวิ่งเข้าหาหรือจับตัวกะทันหัน',
                image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=500',
                location: {
                    lat: 18.89865,
                    lng: 99.0175,
                    name: 'อาคารพัฒนาวิสัยทัศน์',
                    visible: true,
                },
            },
            {
                name: 'Gai',
                breed: 'Bangkaew Mixed',
                gender: 'Male',
                vaccinated: false,
                status: 'danger',
                personality: 'Territorial. Avoid direct approach.',
                description: 'สุนัขเฝ้าถิ่น หวงพื้นที่สนามกีฬากลาง มักเห่าคนแปลกหน้า ห้ามเข้าใกล้เด็ดขาด',
                image: 'https://images.unsplash.com/photo-1537151608828-ea2b117b6297?w=500',
                location: {
                    lat: 18.89312,
                    lng: 99.0163,
                    name: 'บริเวณสนามกีฬากลาง',
                    visible: true,
                },
            },
            {
                name: 'Pui',
                breed: 'Samoyed Mixed',
                gender: 'Female',
                vaccinated: true,
                status: 'friendly',
                personality: 'Very energetic and playful.',
                description: 'ชอบวิ่งเล่นรอบๆ หน้าร้านกาแฟ Cow Cafe ร่าเริงมาก ชอบของกินและขนมสุดๆ',
                image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=500',
                location: {
                    lat: 18.8967,
                    lng: 99.0125,
                    name: 'หน้าร้านกาแฟ Cow Cafe',
                    visible: true,
                },
            },
        ];
        await this.dogModel.insertMany(dogs);
        const news = [
            {
                title: 'Quarterly Campus Vaccination Drive Successfully Completed',
                content: 'In our ongoing commitment to public safety and animal welfare, MJU\'s veterinary team has finalized the third quarter vaccination cycle for all resident campus dogs. This initiative ensures a rabies-free environment for students and staff. Over 50 dogs across the campus were successfully vaccinated and health checked by our community volunteer network.',
                image: 'https://images.unsplash.com/photo-1581888227599-779811939961?w=600',
                category: 'Health Update',
                date: new Date('2023-10-26'),
                views: 1200,
            },
            {
                title: 'New Smart Collar Integration: Real-time Safety Monitoring',
                content: 'MJU Dogs Point is proud to announce the rollout of our latest IoT integration. The new smart collars provide more precise GPS data, allowing our monitoring team to respond faster to dogs straying outside designated safe zones. In collaboration with the Faculty of Engineering, the system will start testing on 10 resident dogs this semester.',
                image: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=600',
                category: 'Technology',
                date: new Date('2023-10-18'),
                views: 843,
            },
            {
                title: 'Harmonious Campus: A Guide to Interacting with Our Resident Dogs',
                content: 'As part of our community awareness month, we\'ve released a new digital handbook for freshmen. Learn how to recognize the behavior of our campus canine residents and the best practices for safe and friendly interactions. The guide highlights dog zones, color statuses (friendly, wary, danger) and who to contact in case of emergencies.',
                image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600',
                category: 'Community',
                date: new Date('2023-10-12'),
                views: 2400,
            },
        ];
        await this.newsModel.insertMany(news);
        const about = new this.aboutModel({
            description: 'ระบบจัดการและแสดงตำแหน่งสุนัขภายในมหาวิทยาลัยแม่โจ้ (MJU Dogs Point System) จัดทำขึ้นโดยกลุ่มนักศึกษาสาขาเทคโนโลยีสารสนเทศ คณะวิทยาศาสตร์ มหาวิทยาลัยแม่โจ้ โดยมีวัตถุประสงค์เพื่ออำนวยความสะดวกในการจัดเก็บข้อมูลสุนัข แบ่งแยกประเภทความเป็นมิตร และระบุพิกัดที่พบเจอเป็นประจำ เพื่อเป็นแนวทางความปลอดภัยในมหาวิทยาลัย',
            teamMembers: [
                {
                    name: 'Eart',
                    role: 'Lead Developer',
                    studentId: 'Comsci 323',
                    image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300',
                },
            ],
        });
        await about.save();
        return 'Database Seeded Successfully with 4 Dogs, 3 News, and About details!';
    }
};
exports.AppService = AppService;
exports.AppService = AppService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(dog_schema_1.Dog.name)),
    __param(1, (0, mongoose_1.InjectModel)(news_schema_1.News.name)),
    __param(2, (0, mongoose_1.InjectModel)(about_schema_1.About.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model])
], AppService);
//# sourceMappingURL=app.service.js.map