import { Poppins } from "next/font/google";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { LoginButton } from "@/components/auth/login-button";
import Image from "next/image";

const font = Poppins({
  subsets: ["latin"],
  weight: ["600"]
})

const Home = () => {
  return(
    <main className="flex h-full flex-col items-center justify-center bg-[#2d3436] bg-gradient-to-br from-[#2d3436] to-black">
      <div className="space-y-6 text-center">
        <h1 className={cn("text-6xl font-semibold text-white drop-shadow-md flex items-center gap-4", font.className)}>
          <Image src="https://next-auth.js.org/img/logo/logo-sm.png" alt="Next Auth Logo" width={60} height={66} className="w-auto h-[60px]" /> Next Auth</h1>
        <p className="text-white text-lg">A simple authentication service</p>
        <div>
          <LoginButton mode="modal" asChild>
            <Button size={'lg'} variant={'secondary'}>Sign In</Button>
          </LoginButton>
        </div>
      </div>
    </main>
  )
}

export default Home;