import { useState } from "react";
import { FaMoon, FaSun, FaBars, FaTimes } from "react-icons/fa";

const Navbar = ({ darkMode, setDarkMode }) => {
  const [navOpen, setNavOpen] = useState(false);

  const links = [
    { name: "Home", href: "" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed w-full z-50 bg-[#0D0D0D]/80 backdrop-blur-md shadow-lg border-b border-[#2A2A2A]">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-16">
        
        {/* Logo */}
        <a href="#home" className="text-2xl font-bold font-logo text-[#C69749] tracking-wider hover:opacity-90 transition">
          Narayan<span className="text-white"> Mali</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-10">
          {links.map(link => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-white hover:text-[#C69749] transition group"
            >
              {link.name}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#C69749] transition-all group-hover:w-full"></span>
            </a>
          ))}

          {/* Dark Mode Toggle */}
          
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setNavOpen(!navOpen)}
          className="md:hidden text-[#C69749] focus:outline-none"
        >
          {navOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {navOpen && (
        <div className="md:hidden bg-[#0D0D0D]/95 backdrop-blur-md border-t border-[#2A2A2A]">
          <div className="flex flex-col px-6 py-4 space-y-4">
            {links.map(link => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setNavOpen(false)}
                className="text-white hover:text-[#C69749] transition"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
