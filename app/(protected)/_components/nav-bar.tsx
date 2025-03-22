"use client";

import { UserButton } from "@/components/auth/user-button";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { FaChevronDown } from "react-icons/fa";

export const NavBar = () => {
  const pathname = usePathname();

  const activePageId = (pageName: string) => {
    switch (pageName) {
      case '/server':
        return 'Server';
      case '/client':
        return 'Client';
      case '/admin':
        return 'Admin';
      case '/settings':
        return 'Settings';
      default:
        return 'Home';
    }
  }

  return (
    <div className="w-full max-w-[600px] bg-secondary flex justify-between items-center rounded-xl shadow-sm p-4">
      <Image className="w-auto h-[40px]" src={'https://next-auth.js.org/img/logo/logo-sm.png'} width={40} height={44} alt="Next Auth Logo" />

      <div className="hidden gap-x-2 md:flex">
        <Button asChild variant={pathname == '/server' ? 'default' : 'outline'}><Link href={'/server'}>Server</Link></Button>
        <Button asChild variant={pathname == '/client' ? 'default' : 'outline'}><Link href={'/client'}>Client</Link></Button>
        <Button asChild variant={pathname == '/admin' ? 'default' : 'outline'}><Link href={'/admin'}>Admin</Link></Button>
        <Button asChild variant={pathname == '/settings' ? 'default' : 'outline'}><Link href={'/settings'}>Settings</Link></Button>
      </div>

      <div className="block md:hidden">
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Button asChild variant={'default'}>
              <p className="text-sm">
                {activePageId(pathname)} 
                <FaChevronDown /></p>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>
              <Link href={'/server'}>Server</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href={'/client'}>Client</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href={'/admin'}>Admin</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href={'/settings'}>Settings</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <UserButton />
    </div>
  )
}