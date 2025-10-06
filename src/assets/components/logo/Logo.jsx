const Logo = () => {
  return (
    <div className="relative flex size-10 items-center justify-center">
      <div className="-rotate-12 h-full w-full transform rounded-xl bg-red-500">
        <div className="absolute h-full w-full rotate-12 transform rounded-xl bg-purple-500">
          <h1>Logo</h1>
          {/* <img src="https://i.pravatar.cc/50?img=9" alt="" /> */}
        </div>
      </div>
    </div>
  );
};

export default Logo;
