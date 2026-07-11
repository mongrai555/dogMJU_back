import { AuthService } from './auth.service';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(loginDto: any): Promise<{
        token: string;
        username: string;
        role: string;
    }>;
    register(registerDto: any, req: any): Promise<{
        _id: import("mongoose").Types.ObjectId;
        username: string;
        role: string;
    }>;
    findAll(req: any): Promise<(import("mongoose").Document<unknown, {}, import("./user.schema").UserDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./user.schema").User & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    delete(id: string, req: any): Promise<{
        success: boolean;
        message: string;
    }>;
}
