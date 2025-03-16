"use client";

import { useCurrentRole } from "@/hooks/use-current-role";
import { UserRole } from "@prisma/client";
import { FormError } from "../form-error";

interface RoleGateProps {
  children: React.ReactNode,
  allowedRole: UserRole
}

export const RoleGate = ({ children, allowedRole }: RoleGateProps) => {
  const userRole = useCurrentRole();

  if (userRole !== allowedRole) return <FormError message="Access Denied! You don't have permission to access this page." />

  return (
    <>{children}</>
  )
}