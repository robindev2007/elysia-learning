import z from "zod";

const SignUpSchema = z.object({
  email: z.email(),
  password: z.string().min(6).max(32),
  name: z.string().min(2).max(32),
});

export const AuthValidation = { SignUpSchema };
