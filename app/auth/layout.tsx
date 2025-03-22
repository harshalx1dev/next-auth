const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-full flex-col items-center justify-center px-4 my-10">
      {children}
    </div>
  )
};

export default AuthLayout;