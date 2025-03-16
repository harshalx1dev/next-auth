"use server";

import { signIn } from '@/auth';
import { getTwoFactorConfirmationByUserId } from '@/data/two-factor-confirmation';
import { getTwoFactorTokenByEmail } from '@/data/two-factor-token';
import { getUserByEmail } from '@/data/user';
import { db } from '@/lib/db';
import { sendTwoFactorTokenEmail, sendVerificationEmail } from '@/lib/mail';
import { generateTwoFactorToken, generateVerificationToken } from '@/lib/tokens';
import { DEFAULT_LOGIN_REDIRECT } from '@/routes';
import { LoginSchema } from '@/schemas';
import { AuthError } from 'next-auth';
import * as zod from 'zod';

export const login = async (values: zod.infer<typeof LoginSchema>, callbackUrl?: string) => {
  const validatedData = LoginSchema.safeParse(values);

  if (!validatedData.success) return { error: 'Invalid data!' }

  const { email, password, code } = validatedData.data;

  try {
    const user = await getUserByEmail(email);
    if (!user || !user.email || !user.password) return { error: 'Invalid Credentials!' };

    if (!user.emailVerified) {
      const verificationToken = await generateVerificationToken(email);

      await sendVerificationEmail(verificationToken.email, verificationToken.token);

      return { success: 'Confirmation email sent!' };
    }

    if (user.isTwoFactorEnabled && user.email) {

      if (code) {
        const twoFactorToken = await getTwoFactorTokenByEmail(user.email);

        if (!twoFactorToken) return { error: 'Invalid code!' }

        if (twoFactorToken.token !== code) return { error: 'Invalid code!' }

        const hasExpired = new Date(twoFactorToken.expires) < new Date();

        if (hasExpired) return { error: 'Token has expired!' }

        await db.twoFactorToken.delete({
          where: { id: twoFactorToken.id }
        });

        const existingConfirmation = await getTwoFactorConfirmationByUserId(user.id);

        if (existingConfirmation) {
          await db.twoFactorConfirmation.delete({
            where: { id: existingConfirmation.id }
          })
        }

        await db.twoFactorConfirmation.create({
          data: {
            userId: user.id,
          }
        })
      } else { 
        const twoFactorToken = await generateTwoFactorToken(user.email);
        await sendTwoFactorTokenEmail(user.email, twoFactorToken.token);
        
        return { twoFactor: true };
      }
    }

    await signIn('credentials', {
      email,
      password,
      redirectTo: callbackUrl || DEFAULT_LOGIN_REDIRECT
    });

  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return { error: 'Invalid Credentials!' }
        default:
          console.log('login.ts: ', error);
          return { error: 'Something went wrong!' }
      }
    }

    throw error;
  }

  return { success: 'User logged in!' }
}