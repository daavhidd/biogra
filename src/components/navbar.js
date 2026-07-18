import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { profile } from "../data/profile";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Journey", href: "#timeline" },
  { label: "Achievements", href: "#achievements" },
  { label: "Gallery", href: "#gallery" },
  { label: "Publications", href: "#publications" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const onHome = pathname === "/";

  const toggleMobileMenu = () => setIsMobileMenuOpen((open) => !open);
  const closeMenu = () => setIsMobileMenuOpen(false);

  // On sub-pages the in-page anchors don't exist, so point them back to the
  // homepage section (e.g. "/#about").
  const hrefFor = (href) => (onHome ? href : `/${href}`);

  // Initials fallback for the brand mark.
  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header>
      <nav className="bg-[#1C2B46] fixed top-0 left-0 w-full z-50 border-gray-200 px-4 lg:px-8 py-3">
        <div className="flex flex-wrap items-center justify-between max-w-7xl mx-auto">
          {/* Brand */}
          <Link to="/" onClick={closeMenu} className="flex items-center gap-3">
            <span className="flex items-center justify-center h-10 w-10 rounded-full bg-[#C4A35A] text-white font-bold text-sm shrink-0">
              {initials || "★"}
            </span>
            <span
              className="text-white font-bold leading-tight"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              {profile.name}
            </span>
          </Link>

          {/* Mobile toggle */}
          <div className="flex items-center">
            <button
              onClick={toggleMobileMenu}
              type="button"
              className="inline-flex items-center p-2 ml-1 text-sm bg-[#1C2B46] text-white rounded-xl lg:hidden hover:bg-[#26375A]"
              aria-controls="mobile-menu"
              aria-expanded={isMobileMenuOpen}
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className={`w-6 h-6 ${isMobileMenuOpen ? "hidden" : "block"}`}
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                  clipRule="evenodd"
                ></path>
              </svg>
              <svg
                className={`w-6 h-6 ${isMobileMenuOpen ? "block" : "hidden"}`}
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </button>
          </div>

          {/* Links */}
          <div
            className={`${
              isMobileMenuOpen ? "block" : "hidden"
            } justify-between items-center w-full lg:flex lg:w-auto lg:order-1`}
            id="mobile-menu"
          >
            <ul className="flex flex-col mt-4 space-y-2 font-medium lg:flex-row lg:space-y-0 lg:space-x-7 lg:mt-0">
              {NAV_LINKS.map((link) => (
                <li
                  key={link.href}
                  className="pb-1 border-b border-white/10 lg:border-0"
                >
                  <a
                    href={hrefFor(link.href)}
                    onClick={closeMenu}
                    className="block py-2 pr-4 pl-3 text-white/90 rounded hover:bg-[#C4A35A] lg:hover:bg-transparent lg:hover:text-[#C4A35A] lg:p-0 transition-colors"
                    style={{ fontFamily: "'Georgia', serif" }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
