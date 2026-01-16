import { Body, Controller, Req, Get, Post, HttpCode, HttpStatus, HttpException, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { authPayload } from './dto/auth.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { UsersService } from '../users/users.service';

@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private usersService: UsersService
  ) { }

  @HttpCode(HttpStatus.OK)
  @Post('login')
  async signIn(@Body() signInDto: authPayload) {
    try {
      const user = await this.authService.signIn(signInDto);
      return user;
    } catch (error) {
      throw new HttpException('Invalid Credentials', HttpStatus.UNAUTHORIZED);
    }
  }

  @HttpCode(HttpStatus.OK)
  @Post('register')
  async signup(@Body() signInDto: authPayload) {
    try {
      const user = await this.authService.signup(signInDto);
      return user;
    } catch (error) {
      if (error.status === 409) {
        throw new HttpException('Email already exists', HttpStatus.CONFLICT);
      }
      throw new HttpException('Registration failed', HttpStatus.BAD_REQUEST);
    }
  }

  @Get('status')
  @UseGuards(JwtAuthGuard)
  async status(@Req() req: Request) {
    const userEmail = req['user'].email;
    const user = await this.usersService.findByEmail(userEmail);
    return {
      status: 'authenticated',
      user: req['user'],
      isAdmin: user?.isAdmin || false
    };
  }

  @Get('check-admin')
  @UseGuards(JwtAuthGuard)
  async checkAdmin(@Req() req: Request) {
    const userEmail = req['user'].email;
    const user = await this.usersService.findByEmail(userEmail);
    return { isAdmin: user?.isAdmin || false };
  }
}