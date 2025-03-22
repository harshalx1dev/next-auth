"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { SettingsSchema } from "@/schemas";
import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import * as zod from "zod";
import { UserRole } from "@prisma/client";
import { Switch } from "@/components/ui/switch";
import { useSession } from "next-auth/react";
import { zodResolver } from "@hookform/resolvers/zod";
import settings from "@/actions/settings";
import { FormSuccess } from "@/components/form-success";
import { FormError } from "@/components/form-error";

const SettingsPage = () => {
  const { update, data } = useSession();
  const user = data?.user
  const [isPending, startTransition] = useTransition();
  const [success, setSuccess] = useState<string | undefined>();
  const [error, setError] = useState<string | undefined>();
  const [forceRender, setForceRender] = useState<number>(0);

  const form = useForm<zod.infer<typeof SettingsSchema>>({
    resolver: zodResolver(SettingsSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      newPassword: "",
      role: UserRole.USER,
      isTwoFactorEnabled: false
    }
  });

  const handleSubmit = (values: zod.infer<typeof SettingsSchema>) => {
    startTransition(async () => {

      try {
        const settingsRes = await settings(values);

        if (settingsRes?.error) {
          setSuccess(undefined);
          setError(settingsRes.error);
        }

        if (settingsRes?.success) {
          update();
          setError(undefined);
          setSuccess(settingsRes.success);
        }

      } catch (error) {
        console.log('Error updating settings: ', error);
        setError('Something went wrong!');
      }
    })
  };

  useEffect(() => {
    if (user) {
      form.reset({
        name: user.name ?? "",
        email: user.email ?? "",
        password: "",
        newPassword: "",
        role: user.role ?? UserRole.USER,
        isTwoFactorEnabled: user.isTwoFactorEnabled ?? false
      });
      setForceRender((prevState) => prevState+1);
    }
  }, [user, form]);

  return (
    <Card className="w-full max-w-[600px] shadow-md bg-secondary rounded-xl">
      <CardHeader>
        <p className="text-2xl font-bold text-center flex items-center justify-center gap-x-4">Settings</p>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form className="space-y-6" onSubmit={form.handleSubmit(handleSubmit)}>
            <FormField
              name="name"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="John Doe" disabled={isPending} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {!user?.isOAuth && (
              <>
                <FormField
                  name="email"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="example@mail.com" disabled={isPending} type="email" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  name="password"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="******" disabled={isPending} type="password" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  name="newPassword"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>New Password</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="******" disabled={isPending} type="password" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </>
            )}
            <FormField
              key={forceRender}
              name="role"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Role</FormLabel>
                  <FormControl>
                    <Select disabled={isPending} onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={UserRole.ADMIN}>Admin</SelectItem>
                        <SelectItem value={UserRole.USER}>User</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {!user?.isOAuth && (<FormField
              name="isTwoFactorEnabled"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <div className="flex justify-between items-center w-full shadow-md p-4 rounded-md">
                    <div className="space-y-0.5">
                      <FormLabel>Two Factor Authentication</FormLabel>
                      <FormDescription>Enable or disable two factor authentication for your account</FormDescription>
                    </div>
                    <FormControl>
                      <Switch checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />)}
            <FormSuccess message={success} />
            <FormError message={error} />
            <Button type="submit" size={'lg'} className="w-full" disabled={isPending}>Save Changes</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}

export default SettingsPage;