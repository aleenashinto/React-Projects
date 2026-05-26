import { FaUser, FaChevronDown } from "react-icons/fa";

function Navbar() {
  return (
    <header className="w-full h-[90px] bg-[#070A12] border-b border-white/5">
      
      <div className="max-w-7xl mx-auto h-full flex items-center justify-between px-6">

        {/* LEFT - LOGO */}
        <div className="flex items-center gap-3">
          <img
            src="https://wp.xpressbuddy.com/cryco/wp-content/uploads/2024/04/logo.svg"
            alt="logo"
            className="w-10 h-10"
          />

          <div className="leading-tight">
            <h1 className="text-white font-bold tracking-widest text-lg">
              CRYCO
            </h1>
            <p className="text-gray-400 text-[10px] tracking-widest">
              CRYPTO THEME
            </p>
          </div>
        </div>

        {/* CENTER - MENU */}
        <nav className="hidden md:flex items-center gap-10 text-sm text-gray-300">

          <div className="flex items-center gap-1 hover:text-white cursor-pointer">
            Home <FaChevronDown className="text-[10px]" />
          </div>

          <div className="hover:text-white cursor-pointer">
            Ico Chart
          </div>

          <div className="hover:text-white cursor-pointer">
            Roadmap
          </div>

          <div className="hover:text-white cursor-pointer">
            Features
          </div>

          <div className="flex items-center gap-1 hover:text-white cursor-pointer">
            Blog <FaChevronDown className="text-[10px]" />
          </div>

          <div className="hover:text-white cursor-pointer">
            Contact
          </div>
        </nav>

        {/* RIGHT - LOGIN BUTTON */}
        <div>
          <button className="flex items-center gap-2 px-5 py-2 rounded-full border border-white/20 text-sm text-white hover:border-green-400 transition">

            <span className="w-6 h-6 flex items-center justify-center rounded-full bg-green-500/20">
              <FaUser className="text-green-400 text-xs" />
            </span>

            Login
          </button>
        </div>

      </div>
    </header>
  );
}

export default Navbar;