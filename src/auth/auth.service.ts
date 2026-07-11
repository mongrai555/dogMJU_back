import { Injectable, OnModuleInit, UnauthorizedException, ConflictException, ForbiddenException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './user.schema';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService implements OnModuleInit {
  private jwtSecret: string;

  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private configService: ConfigService,
  ) {
    this.jwtSecret = this.configService.get<string>('JWT_SECRET') || 'mju_canine_secret_key_12345';
  }

  async onModuleInit() {
    // Seed default admin if no users exist
    const count = await this.userModel.countDocuments();
    if (count === 0) {
      const username = this.configService.get<string>('SEED_ADMIN_USERNAME') || 'admin';
      const password = this.configService.get<string>('SEED_ADMIN_PASSWORD');
      
      if (!password) {
        console.error('CRITICAL: SEED_ADMIN_PASSWORD environment variable is not defined. Default admin account seeding failed.');
        return;
      }
      
      const hashedPassword = await bcrypt.hash(password, 10);
      await this.userModel.create({
        username,
        password: hashedPassword,
        role: 'admin',
      });
      console.log(`Seeded default admin user: username=${username}`);
    }
  }

  async login(loginDto: any) {
    const { username, password } = loginDto;
    const user = await this.userModel.findOne({ username });

    if (!user) {
      throw new UnauthorizedException('Invalid username or password');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password!);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid username or password');
    }

    const token = jwt.sign(
      { userId: user._id, username: user.username, role: user.role },
      this.jwtSecret,
      { expiresIn: '7d' },
    );

    return {
      token,
      username: user.username,
      role: user.role,
    };
  }

  async register(registerDto: any, currentUserRole: string) {
    if (currentUserRole !== 'admin') {
      throw new ForbiddenException('Only admin can add staff or admin accounts');
    }

    const { username, password, role } = registerDto;

    const existingUser = await this.userModel.findOne({ username });
    if (existingUser) {
      throw new ConflictException('Username already exists');
    }

    if (!['admin', 'staff'].includes(role)) {
      throw new ConflictException('Role must be admin or staff');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await this.userModel.create({
      username,
      password: hashedPassword,
      role,
    });

    return {
      _id: newUser._id,
      username: newUser.username,
      role: newUser.role,
    };
  }

  async findAll(currentUserRole: string) {
    if (currentUserRole !== 'admin') {
      throw new ForbiddenException('Only admin can list staff or admin accounts');
    }
    return this.userModel.find({}, '-password').sort({ createdAt: -1 });
  }

  async delete(id: string, currentUserId: string, currentUserRole: string) {
    if (currentUserRole !== 'admin') {
      throw new ForbiddenException('Only admin can delete staff or admin accounts');
    }

    if (id === currentUserId) {
      throw new ConflictException('You cannot delete your own account');
    }

    const user = await this.userModel.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    await this.userModel.findByIdAndDelete(id);
    return { success: true, message: 'User deleted successfully' };
  }

  verifyToken(token: string) {
    try {
      return jwt.verify(token, this.jwtSecret) as any;
    } catch (e) {
      throw new UnauthorizedException('Invalid token');
    }
  }
}
