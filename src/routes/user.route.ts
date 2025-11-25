import { Router } from "express";
import { UserController } from "../controllers/user.controller";

const router: Router = Router();
const userController = new UserController();

router.get('/api/users',userController.getAllUsers);
router.get('/api/users/:id',userController.getUserById);
router.post('/api/users',userController.createUser);
router.put('/api/users/:id',userController.updateUser);
router.delete('/api/users/:id',userController.deleteUser);

export default router;