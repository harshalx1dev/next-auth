"use client";

import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { RoleGate } from "@/components/auth/role-gate";
import { FormSuccess } from "@/components/form-success";
import { UserRole } from "@prisma/client";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { admin } from "@/actions/admin";

const AdminPage = () => {

  const routeHandler = async () => {
    const routeRes = await fetch('/api/admin');
    const data = await routeRes.json();
    
    if (data.status !== 200) toast.success(data.message) 
    else toast.error(data.message);
  };

  const actionHandler = async () => {
    const actionRes = await admin();

    if (actionRes.status !== 200) toast.success(actionRes.message) 
    else toast.error(actionRes.message);
  }

  return (
    <Card className="w-full max-w-[600px] shadow-md bg-secondary rounded-xl">
      <CardHeader>
        <p className="text-2xl font-bold text-center">Admin</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <RoleGate allowedRole={UserRole.ADMIN}>
          <FormSuccess message="Hello Admin User!" />
        </RoleGate>
        <div className="flex flex-row items-center justify-between shadow-md rounded-lg p-4">
          <p className="text-md font-medium">Admin only API Route!</p>
          <Button onClick={routeHandler}>Test Route</Button>
        </div>
        <div className="flex flex-row items-center justify-between shadow-md rounded-lg p-4">
          <p className="text-md font-medium">Admin only Server Action!</p>
          <Button onClick={actionHandler}>Test Action</Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default AdminPage;
