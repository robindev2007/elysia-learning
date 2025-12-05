// app/users/users.route.ts
import express from "express";
import { UsersController } from "./users.controller";

const router = express();

router.get("/", UsersController.getAllUsers);
router.post("/list", () => UsersController.createUser);

export const UsersRoutes = router;
