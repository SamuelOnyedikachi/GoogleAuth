import { User } from "./user.entity";
import { Repository } from "typeorm";
export declare class UserService {
    private readonly usersRepository;
    constructor(usersRepository: Repository<User>);
    create(userData: Partial<User>): Promise<User>;
    findByEmail(email: string): Promise<User | null>;
    findById(id: string): Promise<User | null>;
}
