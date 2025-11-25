import { User } from '../types/user.type';

export const users: User[] = [
    { id: "user1", username: 'john_doe', email: 'john@example.com', name: 'John Doe', age: 30 },
    { id: "user2", username: 'jane_smith', email: 'jane@example.com', name: 'Jane Smith', age: 25 },
];

export interface IUserRepostory {
    getUsers(): User[];              // ✔ return list
    getUserById(id: string): User | undefined;
    addUser(user: User): User;
    updateUser(id: string, user: User): User | undefined;
    deleteUser(id: string): User | undefined;
}

export class UserRepository implements IUserRepostory {
    updateUser(id: string,updated: User): User | undefined {
        const index = users.findIndex(user => user.id === id);
        if (index < 0) {
            return updated;
        }

    }
    deleteUser(id: string): User | undefined {
        const index = users.findIndex(user => user.id === id);
        if (index < 0) {
            return undefined;
        }
    }
    getUsers(): User[] {
        return users;
    }
    getUserById(id: string) {
        return users.find(user => user.id === id);
    }
    addUser(user: User) {
        return users;
    }

}