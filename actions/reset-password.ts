"use server";

import { getUserByEmail } from "@/data/user";
import { ResetPasswordSchema } from "./../schemas/index";
import * as zod from "zod";
import { sendPasswordResetEmail } from "@/lib/mail";
import { generatePasswordResetToken } from "@/lib/tokens";

export const resetPassword = async (
  values: zod.infer<typeof ResetPasswordSchema>
) => {
  const validatedData = ResetPasswordSchema.safeParse(values);

  if (!validatedData.success) return { error: "Invalid data!" };

  const { email } = validatedData.data;

  try {
    const existingUser = await getUserByEmail(email);

    if (!existingUser) return { error: "Email does not exist!" };

    const passwordResetToken = await generatePasswordResetToken(
      existingUser.email
    );

    await sendPasswordResetEmail(existingUser.email, passwordResetToken.token);

    return { success: "Password reset mail sent!" };
  } catch (error) {
    console.log(error);
    
    return { error: "Something went wrong!" };

    throw error;
  }
};
