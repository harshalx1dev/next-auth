"use server";

import { getUserByEmail, getUserById } from "@/data/user";
import { currentUser } from "@/lib/current-user";
import { db } from "@/lib/db";
import { sendVerificationEmail } from "@/lib/mail";
import { generateVerificationToken } from "@/lib/tokens";
import { SettingsSchema } from "@/schemas";
import bcrypt from "bcryptjs";
import * as zod from "zod";

const settings = async (values: zod.infer<typeof SettingsSchema>) => {
  const validatedFields = SettingsSchema.safeParse(values);
  const user = await currentUser();

  if (!user) return { error: 'Unauthorized!' };

  const existingUser = await getUserById(user.id || "");

  if (!existingUser) return { error: 'Unauthorized!' };

  if (validatedFields.error) return { error: 'Invalid data!' };

  if (user.isOAuth) {
    values.email = undefined;
    values.isTwoFactorEnabled = undefined;
    values.password = undefined;
    values.newPassword = undefined;
  }

  if (values.email && values.email !== user.email) {
    const emailExists = await getUserByEmail(values.email || "");
    if (emailExists) return { error: "Email already exists!" };

    const verificationToken = await generateVerificationToken(values.email);

    await sendVerificationEmail(verificationToken.email, verificationToken.token);

    return { success: "Verification email sent!" }
  }

  if (values.password && values.newPassword && existingUser.password) {
    const passwordMatch = bcrypt.compare(values.password, existingUser.password)
    if (!passwordMatch) return { error: 'Old password does not match!' } 

    values.password = await bcrypt.hash(values.newPassword, 10);
    values.newPassword = undefined;
  }

  const updatedData = await db.user.update({
    where: { id: user.id },
    data: { ...values }
  });

  return { success: "Settings updated successfully!" }
}

export default settings;