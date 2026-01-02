const Navbar = () => {
  return (
    <nav className="bg-[#020f1c] px-4 sm:px-8 py-2 flex items-center">
      <div className="flex items-center gap-2">
        <img
          src="https://product-app-backend-one.vercel.app/images/logo.png"
          className="w-14 h-14 rounded-full shadow-lg"
          alt="OrbiTech Logo"
        />
        <span className="text-white text-xl font-bold font-orbitron">
          OrbiTech
        </span>
      </div>
    </nav>
  );
};

export default Navbar;
