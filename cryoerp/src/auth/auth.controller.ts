import { Body, Controller, Get, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UserService } from '../user/user.service';
import { RegisterDto } from './dto/Register.dto';
import { LoginDto } from './dto/Login.dto';
import { Public } from '../common/decorators/public.decorator';
import { CurrentUser } from '../common/decorators/CurrentUser.decorator';
import { User } from '../user/user.entity';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService,
        private readonly userService: UserService,
    ) { }

    @Public()
    @Post('register')
    register(@Body() registerDto: RegisterDto) {
        const user = this.userService.create(registerDto.email, registerDto.username, registerDto.password);
        return user;
    }

    @Public()
    @Post('login')
    async login(@Body() loginDto: LoginDto) {
        const user = await this.authService.validateUser(loginDto.email, loginDto.password);
        const token = this.authService.login(user);
        return { access_token: token };
    }

    @Get('profile')
    getProfile(@CurrentUser() user: User) {
        return user;
    }
}
