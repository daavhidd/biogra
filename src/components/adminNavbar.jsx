import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/images/absuLogo.png";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdClose } from "react-icons/io";

const Navbar = ({ toggleSidebar, isSidebarOpen }) => {
  return (
    <nav className="h-[69px] px-5 flex justify-between items-center bg-[#1C2B46] fixed top-0 left-0 right-0 z-[90] shadow-lg">
      {/* Logo + Title */}
      <Link to="/" className="flex items-center gap-3">
        <img src={logo} alt="School Logo" className="h-12 w-11 object-contain" />
        <div className="leading-tight">
          <p className="uppercase font-bold text-white text-xs tracking-widest">
            Abia State
          </p>
          <p className="uppercase font-bold text-[#C4A35A] text-xs tracking-widest">
            University
          </p>
        </div>
      </Link>

      {/* Right side: could hold avatar or admin label */}
      <div className="hidden lg:flex items-center gap-3">
        <span className="text-white/60 text-sm font-medium tracking-wide">
          Admin Portal
        </span>
        <div className="h-8 w-8 rounded-full bg-[#C4A35A] flex items-center justify-center text-white font-bold text-sm">
          A
        </div>
      </div>

      {/* Hamburger — mobile only */}
      <button
        onClick={toggleSidebar}
        className="lg:hidden text-[#C4A35A] focus:outline-none p-1 rounded-md hover:bg-white/10 transition-colors"
        aria-label="Toggle Sidebar"
      >
        {isSidebarOpen ? (
          <IoMdClose className="h-7 w-7" />
        ) : (
          <GiHamburgerMenu className="h-7 w-7" />
        )}
      </button>
    </nav>
  );
};

export default Navbar;