import Elysia from "elysia";
import { AuthController } from "./auth.controller";
import { AuthValidation } from "./auth.validation";
const router = new Elysia();

router.post("/signup", AuthController.signUp, {
  body: AuthValidation.SignUpSchema,
});

export const AuthRoutes = router;
