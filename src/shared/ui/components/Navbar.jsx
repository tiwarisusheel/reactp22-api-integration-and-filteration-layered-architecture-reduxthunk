
import { useState } from "react";
import { NavLink } from "react-router";
import {
  Box,
  ShoppingCart,
  Menu,
  X,
} from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/main", end: true },
    { name: "Shop", path: "/main/products" },
    { name: "About", path: "/main/about" },
  ];

  const linkClass = ({ isActive }) =>
    `transition hover:text-fuchsia-800 ${
      isActive ? "text-fuchsia-800 font-bold" : ""
    }`;

  return (
    <nav className="relative flex items-center justify-between bg-blue-300 px-4 py-4 sm:px-6 lg:px-10">

      {/* Logo */}
      <h1 className="text-xl font-bold">Logo</h1>

      {/* Desktop Navigation */}
      <div className="hidden items-center gap-10 text-lg md:flex">
        {navLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.end}
            className={linkClass}
          >
            {link.name}
          </NavLink>
        ))}
      </div>

      {/* Desktop Actions */}
      <div className="hidden items-center gap-6 md:flex">
        <NavLink to="/main/cart" className={linkClass}>
          <ShoppingCart size={22} />
        </NavLink>

        <NavLink to="/main/orders" className={linkClass}>
          <Box size={22} />
        </NavLink>

        <button className="rounded-md bg-red-700 px-5 py-2 text-white hover:bg-red-800">
          Logout
        </button>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="md:hidden"
        aria-label="Toggle navigation menu"
        aria-expanded={isMenuOpen}
      >
        {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
      </button>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="absolute left-0 top-full z-50 flex w-full flex-col gap-5 bg-blue-300 p-5 shadow-lg md:hidden">

          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.end}
              onClick={() => setIsMenuOpen(false)}
              className={linkClass}
            >
              {link.name}
            </NavLink>
          ))}

          <div className="flex items-center gap-6 border-t border-blue-400 pt-4">
            <NavLink
              to="/main/cart"
              onClick={() => setIsMenuOpen(false)}
              className={linkClass}
            >
              <ShoppingCart size={22} />
            </NavLink>

            <NavLink
              to="/main/orders"
              onClick={() => setIsMenuOpen(false)}
              className={linkClass}
            >
              <Box size={22} />
            </NavLink>

            <button className="rounded-md bg-red-700 px-5 py-2 text-white">
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
