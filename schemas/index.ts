import { UserRole } from "@prisma/client";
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


const emptyToUndefined = <T extends zod.ZodTypeAny>(schema: T) =>
  zod.preprocess((value) => (typeof value === "string" && value.trim() === "" ? undefined : value), schema.optional());

export const SettingsSchema = zod.object({
  name: emptyToUndefined(zod.string()),
  email: emptyToUndefined(zod.string().email()),
  password: emptyToUndefined(zod.string().min(6)),
  newPassword: emptyToUndefined(zod.string().min(6)),
  isTwoFactorEnabled: zod.optional(zod.boolean()),
  role: zod.enum([UserRole.ADMIN, UserRole.USER]),
}).refine(({ password, newPassword }) => {
  if (password && !newPassword) return false;
  return true;
}, {
  message: "New password is required",
  path: ["newPassword"]
}).refine(({ password, newPassword }) => {
  if (newPassword && !password) return false;
  return true;
}, {
  message: "Password is required",
  path: ["password"]
});