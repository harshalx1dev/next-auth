import Image from "next/image";

interface HeaderProps { // This is a comment
  label: string;
}

export const Header = ({ label }: HeaderProps) => {
  return (
    <div className="w-full flex flex-col items-center justify-center gap-y-4">
      <h1 className={"text-3xl font-semibold flex items-center gap-4"}><Image width={30} height={33} className="w-auto h-[30px]" src="https://next-auth.js.org/img/logo/logo-sm.png" alt="Next Auth Logo" /> Auth</h1>
      <p className="text-muted-foreground text-sm">{label}</p>
    </div>
  )
};
