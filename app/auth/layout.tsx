const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-[#2d3436] bg-gradient-to-br from-[#2d3436] to-black">
      {children}
    </div>
  )
};

export default AuthLayout;