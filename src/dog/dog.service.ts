import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Dog, DogDocument } from './dog.schema';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class DogService {
  constructor(@InjectModel(Dog.name) private dogModel: Model<DogDocument>) {}

  async findAll(query?: any): Promise<Dog[]> {
    const filter: any = {};
    if (query) {
      if (query.status) {
        filter.status = query.status;
      }
      if (query.visible !== undefined) {
        // Handle visible filter (e.g. true/false for user map)
        filter['location.visible'] = query.visible === 'true' || query.visible === true;
      }
      if (query.search) {
        const regex = new RegExp(query.search, 'i');
        filter.$or = [{ name: regex }, { breed: regex }];
      }
    }
    return this.dogModel.find(filter).sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string): Promise<Dog> {
    const dog = await this.dogModel.findById(id).exec();
    if (!dog) {
      throw new NotFoundException(`Dog with ID ${id} not found`);
    }
    return dog;
  }

  async create(createDogDto: any): Promise<Dog> {
    const newDog = new this.dogModel(createDogDto);
    return newDog.save();
  }

  async update(id: string, updateDogDto: any): Promise<Dog> {
    const updatedDog = await this.dogModel
      .findByIdAndUpdate(id, updateDogDto, { new: true })
      .exec();
    if (!updatedDog) {
      throw new NotFoundException(`Dog with ID ${id} not found`);
    }
    return updatedDog;
  }

  async delete(id: string): Promise<any> {
    const dog = await this.dogModel.findByIdAndDelete(id).exec();
    if (!dog) {
      throw new NotFoundException(`Dog with ID ${id} not found`);
    }

    // Check if the image is a local upload and delete it
    if (dog.image && dog.image.startsWith('/public/uploads/')) {
      const filePath = path.join(process.cwd(), dog.image);
      if (fs.existsSync(filePath)) {
        try {
          fs.unlinkSync(filePath);
        } catch (err) {
          console.error(`Failed to delete image file ${filePath}:`, err);
        }
      }
    }

    return { deleted: true };
  }

  async toggleVisibility(id: string): Promise<Dog> {
    const dog = await this.findOne(id);
    dog.location.visible = !dog.location.visible;
    
    // Explicitly mark path as modified since nested object fields in schema can sometimes bypass detection
    const updatedDog = await this.dogModel.findByIdAndUpdate(
      id,
      { $set: { 'location.visible': dog.location.visible } },
      { new: true }
    ).exec();

    if (!updatedDog) {
      throw new NotFoundException(`Dog with ID ${id} not found`);
    }
    return updatedDog;
  }
}
