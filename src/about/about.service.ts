import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { About, AboutDocument } from './about.schema';

@Injectable()
export class AboutService {
  constructor(@InjectModel(About.name) private aboutModel: Model<AboutDocument>) {}

  async getAbout(): Promise<About> {
    let about = await this.aboutModel.findOne().exec();
    if (!about) {
      // Create a default about details if empty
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

  async updateAbout(updateAboutDto: any): Promise<About> {
    let about = await this.aboutModel.findOne().exec();
    if (!about) {
      about = new this.aboutModel(updateAboutDto);
    } else {
      about.description = updateAboutDto.description ?? about.description;
      if (updateAboutDto.teamMembers) {
        about.teamMembers = updateAboutDto.teamMembers;
      }
    }
    return about.save();
  }
}
