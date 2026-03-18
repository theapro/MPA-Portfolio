import { Link, useLocation } from "react-router-dom";
import Logo from "../assets/aproTEXT.png";

const NavbarMenu = [
  { id: 1, title: "home", to: "/" },
  { id: 2, title: "about", to: "/about" }, // 'me'ni olib tashladim (minimalizm uchun)
  { id: 3, title: "projects", to: "/projects" },
  { id: 4, title: "skills", to: "/skills" },
  { id: 5, title: "links", to: "/links" },
  { id: 6, title: "contact", to: "/contact" },
];

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="bg-[#000000]/90 text-white h-15 pt-3 pb-5 border-b border-white/5 backdrop-filter backdrop-blur-xl sticky top-0 z-50">
      <div className="container h-full flex justify-between items-center">
        {/* Logo - Pulsing effect on hover */}
        <div className="hover:scale-105 active:scale-95 duration-300">
          <Link to="/">
            <img src={Logo} alt="Logo" className="w-[90px] mt-5 brightness-125 transition-all" />
          </Link>
        </div>

        {/* Menu section */}
        <div className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NavbarMenu.map((item, index) => {
              const isActive = location.pathname === item.to;

              return (
                <li 
                  key={item.id} 
                  className="relative px-4 py-2 group overflow-hidden"
                  style={{ 
                    animation: `fadeInDown 0.5s ease forwards ${index * 0.1}s`,
                    opacity: 0 
                  }}
                >
                  <Link
                    to={item.to}
                    className={`relative z-10 text-[13px] uppercase tracking-[0.2em] font-medium transition-all duration-500
                      ${isActive ? "text-codee" : "text-white/40 group-hover:text-white"}`}
                  >
                    {item.title}
                  </Link>

                  {/* 2. Active Indicator - Minimalist Line */}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-codee shadow-[0_-4px_10px_#39fc03]"></span>
                  )}
                  
                  {/* 3. Small Dot for Active State */}
                  {isActive && (
                    <span className="absolute top-2 right-2 w-1 h-1 bg-codee rounded-full animate-ping"></span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Animation Styles */}
      <style>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;