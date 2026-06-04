import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = ["Home", "Studio", "Services", "Contact", "FAQs"];

  return (
    <nav className="w-full px-6 md:px-16 py-5 flex items-center justify-between sticky top-0 bg-white z-50 border-b border-gray-100">
      <span className="text-xl font-semibold tracking-tight text-black font-display">
        Elementum
      </span>

      {/* Desktop links */}
      <ul className="hidden md:flex gap-10 text-sm text-gray-600">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="hover:text-black transition-colors duration-200">
              {l}
            </a>
          </li>
        ))}
      </ul>

      {/* Hamburger - desktop always visible */}
      <button className="hidden md:flex flex-col gap-1.5 p-1" aria-label="menu">
        <span className="block w-6 h-0.5 bg-black" />
        <span className="block w-6 h-0.5 bg-black" />
      </button>

      {/* Mobile hamburger */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-1"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="toggle menu"
      >
        <span className="block w-6 h-0.5 bg-black" />
        <span className="block w-6 h-0.5 bg-black" />
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-md md:hidden">
          <ul className="flex flex-col py-4 px-6 gap-4 text-sm text-gray-600">
            {links.map((l) => (
              <li key={l}>
                <a href="#" className="hover:text-black">{l}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
