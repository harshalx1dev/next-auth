"use server";

import { currentRole } from "@/lib/current-role"
import { UserRole } from "@prisma/client";

export const admin = async () => {
  const role = await currentRole();

  if (role !== UserRole.ADMIN) return { status: 403, message: 'Forbidden Server Action!' }

  return { status: 200, message: 'Allowed Server Action!' }
}