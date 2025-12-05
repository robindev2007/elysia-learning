// routes/index.ts
import { AuthRoutes } from "@/app/auth/auth.route";
import express from "express";
import { UsersRoutes } from "../app/users/users.route";

const routes = express();

const routeModules = [
  {
    path: "/users",
    route: UsersRoutes,
  },

  {
    path: "/auth/otp",
    route: AuthRoutes,
  },
];

routeModules.forEach(({ path, route }) => {
  routes.use(path, route);
});

export default routes;
