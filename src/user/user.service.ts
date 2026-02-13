import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "./user.entity";
import { Repository } from "typeorm";

@Injectable()
export class UserService {
    constructor(
        @InjectRepository  (User)
        private readonly usersRepository: Repository<User>,
    ) {}
    async create(userData: Partial<User>): Promise<User> {
        const newUser = this.usersRepository.create(userData);
        return this.usersRepository.save(newUser);
    }

    async findByEmail(email: string): Promise<User | null> {
        return await this.usersRepository.findOne({ 
            where: { email },
         });
    }
    async findById(id: string): Promise<User | null> {
        return await this.usersRepository.findOne({ 
            where: { id },
         });
    }
}
