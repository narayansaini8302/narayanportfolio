const Footer = () => {
  return (
    <footer className="bg-[#0D0D0D] text-gray-300 py-12 px-4 sm:px-6 lg:px-8 border-t border-[#1f1f1f] relative overflow-hidden">

      {/* Glow Line Effect */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#C69749] to-transparent opacity-50"></div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">

        {/* Brand Section */}
        <div className="text-center md:text-left mb-6 md:mb-0">
          <a href="#home" className="text-2xl font-bold text-white tracking-wide">
            Narayan<span className="text-[#C69749]">Mali</span>
          </a>
          <p className="mt-2 text-gray-400 text-sm">Full Stack Developer</p>
        </div>

        {/* Social Links */}
        <div className="flex flex-col items-center md:items-end">
          <div className="flex space-x-6 mb-4">
            {/* LinkedIn */}
            <a href="https://www.linkedin.com/in/narayan-mali-396936278/" target="_blank" rel="noopener noreferrer"
              className="hover:text-[#C69749] transition-all transform hover:scale-110">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12
                 12 12 12-5.373 12-12-5.373-12-12-12zm-2 16h-2v-6h2v6zm-1-6.891c-.607 0-1.1-.496-1.1-1.109
                 0-.612.492-1.109 1.1-1.109s1.1.497 1.1 
                 1.109c0 .613-.493 1.109-1.1 1.109zm8 6.891h-1.998v-2.861c0-1.881-2.002-1.722-2.002
                 0v2.861h-2v-6h2v1.093c.872-1.616 
                 4-1.736 4 1.548v3.359z" />
              </svg>
            </a>

            {/* GitHub */}
            <a href="https://github.com/narayansaini8302" target="_blank" rel="noopener noreferrer"
              className="hover:text-[#C69749] transition-all transform hover:scale-110">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 
                5.373-12 12 0 5.302 3.438 
                9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 
                1.205.084 1.839 1.237 1.839 1.237 
                1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931
                0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 
                0 0 1.008-.322 3.301 
                1.23.957-.266 1.983-.399 3.003-.404 
                1.02.005 2.047.138 3.006.404 2.291-1.552 
                3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 
                3.176.77.84 1.235 1.911 1.235 3.221 
                0 4.609-2.807 5.624-5.479 
                5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 
                4.765-1.589 8.199-6.086 
                8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>

            {/* Instagram */}
            <a href="https://www.instagram.com/narayanmali01/" target="_blank" rel="noopener noreferrer"
              className="hover:text-[#C69749] transition-all transform hover:scale-110">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 
                4.85.07 3.252.148 4.771 1.691 4.919 
                4.919.058 1.265.069 1.645.069 
                4.849 0 3.205-.012 3.584-.069 
                4.849-.149 3.225-1.664 4.771-4.919 
                4.919-1.266.058-1.644.07-4.85.07-3.204 
                0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 
                0-3.204.013-3.583.07-4.849.149-3.227 
                1.664-4.771 4.919-4.919 1.266-.057 
                1.645-.069 4.849-.069zm0 5.838c-3.403 
                0-6.162 2.759-6.162 6.162s2.759 
                6.163 6.162 6.163 6.162-2.759 
                6.162-6.163c0-3.403-2.759-6.162-6.162-6.162z" />
              </svg>
            </a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Narayan Mali — All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
