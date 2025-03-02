"use server";

import { LoginSchema } from '@/schemas';
import * as zod from 'zod';

export const login = async (values: zod.infer<typeof LoginSchema>) => {
  const validatedData = LoginSchema.safeParse(values);

  if (!validatedData.success) return { error: 'Invalid data!' }

  return { success: 'User logged in!' }
}