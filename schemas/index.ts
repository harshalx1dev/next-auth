import * as zod from "zod";

export const LoginSchema = zod.object({
  email: zod.string().email({
    message: "Please enter a valid email!",
  }),
  password: zod.string().min(1, { message: "Password is required!" }),
  code: zod.optional(zod.string()),
});

export const RegisterSchema = zod.object({
  name: zod.string().min(1, {
    message: "Name is required!",
  }),
  email: zod.string().email({
    message: "Please enter a valid email!",
  }),
  password: zod.string().min(6, {
    message: "Minimum 6 characters!",
  }),
});

export const ResetPasswordSchema = zod.object({
  email: zod.string().email({
    message: "Please enter a valid email!",
  }),
});

export const NewPasswordSchema = zod.object({
  password: zod.string().min(6, {
    message: "Minimum 6 characters!",
  }),
});
