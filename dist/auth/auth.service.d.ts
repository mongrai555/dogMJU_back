import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { User, UserDocument } from './user.schema';
import { ConfigService } from '@nestjs/config';
export declare class AuthService implements OnModuleInit {
    private userModel;
    private configService;
    private jwtSecret;
    constructor(userModel: Model<UserDocument>, configService: ConfigService);
    onModuleInit(): Promise<void>;
    login(loginDto: any): Promise<{
        token: string;
        username: string;
        role: string;
    }>;
    register(registerDto: any, currentUserRole: string): Promise<{
        _id: import("mongoose").Types.ObjectId;
        username: string;
        role: string;
    }>;
    findAll(currentUserRole: string): Promise<(import("mongoose").Document<unknown, {}, UserDocument, {}, import("mongoose").DefaultSchemaOptions> & User & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    delete(id: string, currentUserId: string, currentUserRole: string): Promise<{
        success: boolean;
        message: string;
    }>;
    verifyToken(token: string): any;
}
