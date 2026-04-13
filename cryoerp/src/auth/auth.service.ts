import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import { User } from '../user/user.entity';

@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UserService,
        private readonly jwtService: JwtService,
    ) {}

    async validateUser(email: string, password: string) {
        const user = await this.userService.findByEmail(email);
        let dummyHash = argon2.hash('dummy_password');
        if (user) {
            const passwordValid = await argon2.verify(user.passwordHash, password);
            if (passwordValid) {
                return user;
            } 
            throw new UnauthorizedException('Invalid credentials');
        } else {
            argon2.verify(await dummyHash, password);
            throw new UnauthorizedException('Invalid credentials');
        }
    }

    async login(user: User){
        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role,
        };
        return this.jwtService.sign(payload);
    }
}
