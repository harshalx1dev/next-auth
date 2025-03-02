"use server";

import { RegisterSchema } from '@/schemas';
import * as zod from 'zod';

export const register = async (values: zod.infer<typeof RegisterSchema>) => {
  const validatedData = RegisterSchema.safeParse(values);

  if (!validatedData.success) return { error: 'Invalid data!' }

  return { success: 'User registered!' }
}