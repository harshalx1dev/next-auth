"use client";

import { UserButton } from "@/components/auth/user-button";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const NavBar = () => {
  const pathname = usePathname();

  return (
    <div className="w-[600px] bg-secondary flex justify-between items-center rounded-xl shadow-sm p-4">
      <Image className="w-auto h-[40px]" src={'https://next-auth.js.org/img/logo/logo-sm.png'} width={40} height={44} alt="Next Auth Logo" />

      <div className="flex gap-x-2">
        <Button asChild variant={pathname == '/server' ? 'default' : 'outline'}><Link href={'/server'}>Server</Link></Button>
        <Button asChild variant={pathname == '/client' ? 'default' : 'outline'}><Link href={'/client'}>Client</Link></Button>
        <Button asChild variant={pathname == '/admin' ? 'default' : 'outline'}><Link href={'/admin'}>Admin</Link></Button>
        <Button asChild variant={pathname == '/settings' ? 'default' : 'outline'}><Link href={'/settings'}>Settings</Link></Button>
      </div>

      <UserButton />
    </div>
  )
}