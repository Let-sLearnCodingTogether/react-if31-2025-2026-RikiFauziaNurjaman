import Logo from "../../../components/logo/Logo";

const Login = () => {
  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
      <div className="hidden bg-image p-5 md:block">
        <div className="flex items-center space-x-3">
          <Logo />
          <div className="font-semibold text-2xl text-white tracking-tight">
            Kunang-kunang
          </div>
        </div>
        <div className="font-semibold text-center text-white">
          &copy; 2024 Kunang-kunang : class if31 project
        </div>
      </div>
      <div className="flex items-center justify-center">Right</div>
    </div>
  );
};

export default Login;
