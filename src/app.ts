// app.ts
import openapi from "@elysiajs/openapi";
import Elysia from "elysia";
import routes from "./routes";

const app = new Elysia();

app.onError(({ code, error, status, set }) => {
  // ---- custom messages ----
  if (code === "NOT_FOUND") return status(404, "🚧 Oops, route not found!");
  if (code === "VALIDATION")
    // `error` is a ValidationError – you can inspect details
    return status(400, error.message);
  // ---- generic fallback ----
  // `error` is the original thrown value
  console.error("Unhandled error:", error);
  return status(500, {
    error,
    code,
    status,
    set,
  });
});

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

app.get("/", () => "Hello World!");
app.use(routes);

export default app;
