"use server";

import { signIn } from '@/auth';
import { getUserByEmail } from '@/data/user';
import { sendVerificationEmail } from '@/lib/mail';
import { generateVerificationToken } from '@/lib/tokens';
import { DEFAULT_LOGIN_REDIRECT } from '@/routes';
import { LoginSchema } from '@/schemas';
import { AuthError } from 'next-auth';
import * as zod from 'zod';

export const login = async (values: zod.infer<typeof LoginSchema>) => {
  const validatedData = LoginSchema.safeParse(values);

  if (!validatedData.success) return { error: 'Invalid data!' }

  const { email, password } = validatedData.data;

  try {
    const user = await getUserByEmail(email);
    if (!user || !user.email || !user.password) return { error: 'Invalid Credentials!' };

    if (!user.emailVerified) {
      const verificationToken = await generateVerificationToken(email);

      await sendVerificationEmail(verificationToken.email, verificationToken.token);

      return { success: 'Confirmation email sent!' };
    } 

    await signIn('credentials', {
      email,
      password,
      redirectTo: DEFAULT_LOGIN_REDIRECT
    })
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return { error: 'Invalid Credentials!' }
        default:
          return { error: 'Something went wrong!' }
      }
    }
    
    throw error;
  }

  return { success: 'User logged in!' }
}