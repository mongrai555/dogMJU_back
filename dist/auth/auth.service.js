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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const user_schema_1 = require("./user.schema");
const bcrypt = __importStar(require("bcryptjs"));
const jwt = __importStar(require("jsonwebtoken"));
const config_1 = require("@nestjs/config");
let AuthService = class AuthService {
    userModel;
    configService;
    jwtSecret;
    constructor(userModel, configService) {
        this.userModel = userModel;
        this.configService = configService;
        this.jwtSecret = this.configService.get('JWT_SECRET') || 'mju_canine_secret_key_12345';
    }
    async onModuleInit() {
        const count = await this.userModel.countDocuments();
        if (count === 0) {
            const username = this.configService.get('SEED_ADMIN_USERNAME') || 'admin';
            const password = this.configService.get('SEED_ADMIN_PASSWORD');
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
    async login(loginDto) {
        const { username, password } = loginDto;
        const user = await this.userModel.findOne({ username });
        if (!user) {
            throw new common_1.UnauthorizedException('Invalid username or password');
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new common_1.UnauthorizedException('Invalid username or password');
        }
        const token = jwt.sign({ userId: user._id, username: user.username, role: user.role }, this.jwtSecret, { expiresIn: '7d' });
        return {
            token,
            username: user.username,
            role: user.role,
        };
    }
    async register(registerDto, currentUserRole) {
        if (currentUserRole !== 'admin') {
            throw new common_1.ForbiddenException('Only admin can add staff or admin accounts');
        }
        const { username, password, role } = registerDto;
        const existingUser = await this.userModel.findOne({ username });
        if (existingUser) {
            throw new common_1.ConflictException('Username already exists');
        }
        if (!['admin', 'staff'].includes(role)) {
            throw new common_1.ConflictException('Role must be admin or staff');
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
    async findAll(currentUserRole) {
        if (currentUserRole !== 'admin') {
            throw new common_1.ForbiddenException('Only admin can list staff or admin accounts');
        }
        return this.userModel.find({}, '-password').sort({ createdAt: -1 });
    }
    async delete(id, currentUserId, currentUserRole) {
        if (currentUserRole !== 'admin') {
            throw new common_1.ForbiddenException('Only admin can delete staff or admin accounts');
        }
        if (id === currentUserId) {
            throw new common_1.ConflictException('You cannot delete your own account');
        }
        const user = await this.userModel.findById(id);
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        await this.userModel.findByIdAndDelete(id);
        return { success: true, message: 'User deleted successfully' };
    }
    verifyToken(token) {
        try {
            return jwt.verify(token, this.jwtSecret);
        }
        catch (e) {
            throw new common_1.UnauthorizedException('Invalid token');
        }
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        config_1.ConfigService])
], AuthService);
//# sourceMappingURL=auth.service.js.map