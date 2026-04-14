import { Dictionary, EntityManager } from "@mikro-orm/postgresql";
import { Seeder } from "@mikro-orm/seeder";
import { User } from "../user/user.entity";
import { Role } from "../user/role.enum";
import * as argon2 from 'argon2';


export class UserSeeder extends Seeder{
    async run(em: EntityManager, context: Dictionary){
        context.adminUser = em.create(User, {
            email: 'admin@cryoerp.test',
            username: 'admin',
            passwordHash: await argon2.hash('admin123'),
            role: Role.ADMIN,
        });

        context.regularUser = em.create(User, {
            email: 'user@cryoerp.test',
            username: 'testuser',
            passwordHash: await argon2.hash('user123'),
            role: Role.USER,
        });

        em.persist([context.adminUser, context.regularUser]);
    }
}