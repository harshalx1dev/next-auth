"use client";

import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Button } from "../ui/button";
import { signIn } from "next-auth/react";
import { DEFAULT_LOGIN_REDIRECT } from "@/routes";
import { useSearchParams } from "next/navigation";

type AuthProviders = 'google' | 'github';

export const Social = () => {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || undefined;
  const handleOAuth = async (provider: AuthProviders) => {
    await signIn(provider, {
      redirectTo: callbackUrl || DEFAULT_LOGIN_REDIRECT
    })
  }

  return (
    <div className="w-full flex items-center gap-x-2">
      <Button
        className="w-full"
        variant={"outline"}
        size={"lg"}
        onClick={() => handleOAuth('google')}
      >
        <FcGoogle className="w-5 h-5" />
      </Button>
      <Button
        className="w-full"
        variant={"outline"}
        size={"lg"}
        onClick={() => handleOAuth('github')}
      >
        <FaGithub className="w-5 h-5" />
      </Button>
    </div>
  );
};