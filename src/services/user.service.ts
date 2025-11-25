import { IUserRepostory, UserRepository } from "../repositories/user.repository";
import { User } from "../types/user.type";
import { CreateUserDTO, UpdateUserDTO } from "../dtos/user.dto";

let userRepository: IUserRepostory = new UserRepository();

export class UserService {

    getAllUsers(): User[] {
        let response: User[] =
            userRepository
                .getUsers()
                .map((user: User) => {
                    return {
                        ...user,
                        name: user.name.toUpperCase()      // Example business logic
                    };
                });
        return response;
    }

    getUserById(id: string): User | undefined {
        return userRepository.getUserById(id);
    }

    createUser(dto: CreateUserDTO): User {
        const newUser: User = {
            id: dto.id,
            username: dto.username,
            email: dto.email,
            name: dto.name,
            age: dto.age ?? null
        };

        let existing = userRepository.getUserById?.(newUser.id);
        if (existing) {
            throw new Error(`${newUser.id} already exists.`);
        };

        return userRepository.addUser(newUser);
    }

    updateUser(id: string, dto: UpdateUserDTO): User | undefined {
        let existing = userRepository.getUserById(id);
        if (!existing) {
            throw new Error(`User with id ${id} not found.`);
        }

        const updated: User = {
            ...existing,
            username: dto.username,
            email: dto.email,
            name: dto.name,
            age: dto.age ?? existing.age
        };

        return userRepository.updateUser(id, updated);
    }

    deleteUser(id: string): User | undefined {
        let existing = userRepository.getUserById(id);
        if (!existing) {
            throw new Error(`User with id ${id} not found.`);
        }

        return userRepository.deleteUser(id);
    }
}