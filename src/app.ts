// app.ts
import openapi from "@elysiajs/openapi";
import Elysia from "elysia";
import { errorHandler } from "./middleware/error.middleware";
import routes from "./routes";

const app = new Elysia();

app.use(
  openapi({
    provider: "scalar",
    documentation: {
      openapi: "3.0.0",
      info: {
        title: "LIPBROW_LASH API",
        version: "1.0.0",
      },
    },
  })
);

app.onError(({ error, code }) => {
  return {
    message: "Something went wrong!",
    error,
  };
});

app.get("/", () => {
  const a = {};

  throw new Error("Test Error");

  return a;
});

app.use(routes);
app.use(errorHandler);

export default app;
