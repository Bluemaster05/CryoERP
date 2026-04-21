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
import { ApiBody, ApiCookieAuth, ApiOperation, ApiProperty, ApiResponse, ApiTags } from '@nestjs/swagger';
import { UserResponse } from './dto/user-response.dto';
import { LogoutResponseDto } from './dto/logout-response.dto';
import { LoginResponseDto } from './dto/login-response.dto';
import { CSRFTokenResponseDto } from './dto/csrf-token-response.dto';
import { ErrorResponseDto } from '../common/dto/error-response.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService,
        private readonly userService: UserService,
    ) { }

    @Public()
    @Post('register')
    @ApiOperation({ summary: 'Register a new user' })
    @ApiBody({ type: RegisterDto, description: 'The data required to register a new user' })
    @ApiResponse({ status: 201, description: 'The user that has been successfully registered.', type: UserResponse })
    @ApiResponse({ status: 400, description: 'Bad Request', type: ErrorResponseDto })
    @ApiResponse({ status: 409, description: 'Conflict. A user with the provided email or username already exists.', type: ErrorResponseDto })
    register(@Body() registerDto: RegisterDto) {
        const user = this.userService.create(registerDto.email, registerDto.username, registerDto.password);
        return user;
    }
    
    @Public()
    @Post('login')
    @ApiOperation({ summary: 'Login a user' })
    @ApiBody({ type: LoginDto, description: 'The data required to login a user' })
    @ApiResponse({ status: 201, description: 'A message indicating the result of the login attempt.', type: LoginResponseDto })
    @ApiResponse({ status: 400, description: 'Bad Request', type: ErrorResponseDto })
    @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
    async login(@Body() loginDto: LoginDto, @Res({ passthrough: true }) res: Response ) {
        const user = await this.authService.validateUser(loginDto.email, loginDto.password);
        const token = await this.authService.login(user);

        res.cookie('access_token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', maxAge: 30 * 60 * 1000, path: '/' });
        return { message: 'Login successful' };
    }

    @Post('logout')
    @ApiCookieAuth('access_token')
    @ApiOperation({ summary: 'Logout the current user' })
    @ApiResponse({ status: 201, description: 'A message indicating the result of the logout attempt.', type: LogoutResponseDto })
    @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
    logout(@Res({ passthrough: true }) res: Response) {
        res.clearCookie('access_token', { path: '/', httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict' });
        return { message: 'Logged out' };
    }

    @Get('profile')
    @ApiCookieAuth('access_token')
    @ApiOperation({ summary: 'Get the profile of the current user' })
    @ApiResponse({ status: 200, description: 'The profile of the current user.', type: UserResponse })
    @ApiResponse({ status: 401, description: 'Unauthorized', type: ErrorResponseDto })
    @ApiResponse({ status: 404, description: 'User not found. User removed in some way and id still in request token', type: ErrorResponseDto })
    getProfile(@CurrentUser() user: User) {
        return user;
    }

    @Public()
    @Get('csrf-token')
    @ApiOperation({ summary: 'Get a CSRF token' })
    @ApiResponse({ status: 200, description: 'The generated CSRF token.', type: CSRFTokenResponseDto })
    getCsrfToken(@Res({ passthrough: true }) res: Response, @Req() req: Request) {
        const token = generateCsrfToken(req, res);
        return { token };
    }
}
