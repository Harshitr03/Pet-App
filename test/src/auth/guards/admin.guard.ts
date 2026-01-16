import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { UsersService } from '../../users/users.service';

@Injectable()
export class AdminGuard implements CanActivate {
    constructor(private usersService: UsersService) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        const user = request.user;

        if (!user || !user.email) {
            throw new ForbiddenException('User not authenticated');
        }

        const userDoc = await this.usersService.findByEmail(user.email);

        if (!userDoc || !userDoc.isAdmin) {
            throw new ForbiddenException('Admin access required');
        }

        return true;
    }
}
