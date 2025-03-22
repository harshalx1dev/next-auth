import { SessionProvider } from "next-auth/react";
import { NavBar } from "./_components/nav-bar";

const ProtectedLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <SessionProvider>
      <div className="flex h-full flex-col items-center justify-center gap-y-4 px-4 my-10">
        <NavBar />
        {children}
      </div>
    </SessionProvider>
  );
};

export default ProtectedLayout;