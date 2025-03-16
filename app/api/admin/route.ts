import { currentRole } from "@/lib/current-role";
import { UserRole } from "@prisma/client";
import { NextResponse } from "next/server";

export const GET = async () => {
  const userRole = await currentRole();

  if (userRole !== UserRole.ADMIN) return NextResponse.json({ status: 403, message: 'Forbidden API Route!' });

  return NextResponse.json({ status: 200, message: 'Allowed API Route!' })
}