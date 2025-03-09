"use server";

import bcrypt from "bcryptjs";
import { RegisterSchema } from "@/schemas";
import * as zod from "zod";
import { db } from "@/lib/db";
import { getUserByEmail } from "@/data/user";
import { generateVerificationToken } from "@/lib/tokens";
import { sendVerificationEmail } from "@/lib/mail";

export const register = async (values: zod.infer<typeof RegisterSchema>) => {
  const validatedData = RegisterSchema.safeParse(values);

  if (!validatedData.success) return { error: "Invalid data!" };

  const { email, password, name } = validatedData.data;
  const hashedPass = await bcrypt.hash(password, 10);

  const emailExists = await getUserByEmail(email);

  if (emailExists) {
    return { error: "Email already in use!" };
  }

  await db.user.create({
    data: {
      name,
      email,
      password: hashedPass,
    },
  });

  const verificationToken = await generateVerificationToken(email);
  await sendVerificationEmail(verificationToken.email, verificationToken.token);

  return { success: "Confirmation email sent!" };
};
