// app/users/users.route.ts
import { Elysia } from "elysia";
import { UsersController } from "./users.controller";

const router = new Elysia();

router.get("/", UsersController.getAllUsers, {});
router.post("/list", () => UsersController.createUser);

export const UsersRoutes = router;
