import { Controller, UseGuards, Patch, Request, Body } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
@Controller('users')
export class UsersController {
    constructor(
        private readonly usersService: UsersService
    ) { }
    @UseGuards(JwtAuthGuard)
    @Patch('update-lifestyle')
    async updateLifestyle(@Request() req, @Body() quizData: any) {
        return this.usersService.updateQuiz(req.user.sub, quizData);
    }
}
