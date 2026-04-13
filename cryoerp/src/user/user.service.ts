import { EntityManager } from '@mikro-orm/postgresql';
import { ConflictException, Injectable } from '@nestjs/common';
import *  as argon2 from 'argon2';
import { User } from './user.entity';
@Injectable()
export class UserService {
    constructor(
        private em: EntityManager,
    ) { }

    async create(email: string, username: string, password: string) {
        const sameEmail = await this.em.findOne(User, { email });
        const sameUsername = await this.em.findOne(User, { username });
        if (sameEmail || sameUsername) {
            throw new ConflictException('Email or username already exists');
        }
        const user = this.em.create(User, {
            username,
            email,
            passwordHash: await argon2.hash(password)
        });
        await this.em.persist(user).flush();
        return user;
    }

    async findByEmail(email: string) {
        return this.em.findOne(User, { email });
    }
}
