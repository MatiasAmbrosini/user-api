import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { RegisterDto } from './dto/register.dto';

import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { User } from 'src/users/entities/user.entity';

@Injectable()
export class AuthService {

    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService
    ) { }

    async register({ name, lastname, username, email, password }: RegisterDto) {

        if (await this.usersService.validateUserByEmailOrUsername(email, username)) {

            throw new BadRequestException('Email or username already exists');
        }

        return await this.usersService.create({
            name,
            lastname,
            username,
            email,
            password: await bcrypt.hash(password, 10)
        });
    }

    async login({ email, password }: LoginDto): Promise<{ access_token: string }> {

        const user = await this.validateUser(email, password);
        if (user) {

            const payload = { sub: user.id, email: user.email };
            return {
                access_token: await this.jwtService.signAsync(payload)
            };
        }

        throw new UnauthorizedException('Wrong email or password');
    }

    async validateUser(email: string, password: string): Promise<User | null> {

        const user = await this.usersService.findOneByEmail(email);

        if (user && await bcrypt.compare(password, user.password)) {

            return user;
        }

        return null;
    }
}
