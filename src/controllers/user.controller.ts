import { Request, Response } from "express";
import { UserService } from "../services/user.service";

const userService = new UserService();

export class UserController {

    getAllUsers(req: Request, res: Response) {
        try {
            const users = userService.getAllUsers();
            return res.status(200).json(users);
        } catch (error: any) {
            return res.status(500).json({ message: error.message });
        }
    }

    createUser(req: Request, res: Response) {
        try {
            const newUser = userService.createUser(req.body);
            return res.status(201).json(newUser);
        } catch (error: any) {
            return res.status(400).json({ message: error.message });
        }
    }

    updateUser(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const updated = userService.updateUser(id, req.body);
            return res.status(200).json(updated);
        } catch (error: any) {
            return res.status(404).json({ message: error.message });
        }
    }

    deleteUser(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const deleted = userService.deleteUser(id);
            return res.status(200).json(deleted);
        } catch (error: any) {
            return res.status(404).json({ message: error.message });
        }
    }
}
