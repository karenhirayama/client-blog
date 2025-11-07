import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

function Navbar() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
  ];

  return (
    <nav className="bg-white shadow-md py-4 absolute top-0 z-50 w-full">
      <div className="flex items-center justify-between max-w-7xl mx-auto px-4 px-10">
        <div>
          <Link to="/" className="font-bold text-xl flex items-center gap-2">
            <AutoAwesomeIcon className="text-sky-600" />
            Karen Hirayama
          </Link>
        </div>
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`${
                isActive(item.path)
                  ? "text-sky-600 font-bold"
                  : "text-gray-600 hover:text-gray-900"
              } transition-colors duration-200`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-2xl cursor-pointer text-gray-600 hover:text-gray-900"
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-200 mt-4">
          <div className="flex flex-col gap-2 py-4 px-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`py-2 px-4 rounded-lg transition-colors duration-200 ${
                  isActive(item.path)
                    ? "text-sky-600 font-bold bg-sky-50"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
