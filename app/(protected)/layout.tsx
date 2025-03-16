import { SessionProvider } from "next-auth/react";
import { NavBar } from "./_components/nav-bar";

const ProtectedLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <SessionProvider>
      <div className="flex h-full flex-col items-center justify-center bg-[#2d3436] bg-gradient-to-br from-[#2d3436] to-black gap-y-4">
        <NavBar />
        {children}
      </div>
    </SessionProvider>
  );
};

export default ProtectedLayout;