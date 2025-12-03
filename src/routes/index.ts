// routes/index.ts
import { AuthRoutes } from "@/app/auth/auth.route";
import { Elysia } from "elysia";
import { UsersRoutes } from "../app/users/users.route";

const routes = new Elysia();

const routeModules = [
  {
    path: "/users",
    route: UsersRoutes,
  },
  {
    path: "/auth",
    route: AuthRoutes,
  },
];

routeModules.forEach(({ path, route }) => {
  routes.use(new Elysia({ prefix: path }).use(route));
});

export default routes;
