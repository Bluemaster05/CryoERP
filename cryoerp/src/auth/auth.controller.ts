import { Body, Controller, Get, Post, Req, Res, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UserService } from '../user/user.service';
import { RegisterDto } from './dto/Register.dto';
import { LoginDto } from './dto/Login.dto';
import { Public } from '../common/decorators/public.decorator';
import { CurrentUser } from '../common/decorators/currentUser.decorator';
import { User } from '../user/user.entity';
import { type Request, type Response } from 'express';
import { generateCsrfToken } from '../csrf.config';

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
    async login(@Body() loginDto: LoginDto, @Res({ passthrough: true }) res: Response ) {
        const user = await this.authService.validateUser(loginDto.email, loginDto.password);
        const token = await this.authService.login(user);

        res.cookie('access_token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', maxAge: 30 * 60 * 1000, path: '/' });
        return { message: 'Login successful' };
    }

    @Post('logout')
    logout(@Res({ passthrough: true }) res: Response) {
        res.clearCookie('access_token', { path: '/', httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict' });
        return { message: 'Logged out' };
    }

    @Get('profile')
    getProfile(@CurrentUser() user: User) {
        return user;
    }

    @Public()
    @Get('csrf-token')
    getCsrfToken(@Res({ passthrough: true }) res: Response, @Req() req: Request) {
        const token = generateCsrfToken(req, res);
        // res.cookie('__csrf', token, { httpOnly: true, secure: false, sameSite: 'strict', path: '/' });
        return { token };
    }
}
