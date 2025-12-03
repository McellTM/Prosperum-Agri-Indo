import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import logo from "../assets/logo.png";

const links = [
  { to: "/sustainable-farming", label: "Sustainable Farming" },
  { to: "/about", label: "About Us" },
  { to: "/produce", label: "Produce" },
  { to: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const base =
    "text-sm md:text-base text-gray-700 hover:text-green-700 transition-colors";
  const active = "text-green-700 font-semibold";

  return (
    <header className="sticky top-0 z-40 bg-[#C4A17E] backdrop-blur ">
      <div className="mx-auto max-w-6xl px-4 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img
            src={logo}
            alt="Logo"
            className="size-27 rounded-lg mt-12 object-cover"
            />
          <span className="font-semibold text-xl md:text-3xl">PROSPERUM AGRI INDO</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => (isActive ? active : base)}
            >
              {l.label}
            </NavLink>
          ))}
          <NavLink
            to="/contact"
            className="inline-flex items-center rounded-xl bg-green-700 px-4 py-2 text-white hover:bg-green-800 transition-colors"
          >
            Get a Quote
          </NavLink>
        </nav>

        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg width="24" height="24" fill="currentColor">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-gray-200">
          <div className="mx-auto max-w-6xl px-4 py-3 flex flex-col gap-3">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  isActive ? active : "text-gray-700"
                }
              >
                {l.label}
              </NavLink>
            ))}
            <NavLink
              to="/contact"
              onClick={() => setOpen(false)}
              className="inline-flex w-fit items-center rounded-xl bg-green-700 px-4 py-2 text-white hover:bg-green-800"
            >
              Get a Quote
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
