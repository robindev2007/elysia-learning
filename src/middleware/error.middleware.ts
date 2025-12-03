import { Elysia } from "elysia";

export const errorHandler = new Elysia({ name: "error-handler" }).onError(
  ({ code, error, set }) => {
    return {
      success: false,
      message: "Something went wrong!",
    };
  }
);
