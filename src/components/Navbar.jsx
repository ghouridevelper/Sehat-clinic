import { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services / Doctors" },
  { to: "/book", label: "Book Appointment" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-paper/90 backdrop-blur border-b border-line">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <NavLink to="/" className="flex items-center gap-2 font-display text-xl text-ink">
          <span className="w-2.5 h-2.5 rounded-full bg-accent animate-breathe" aria-hidden="true" />
          Sehat Clinics
        </NavLink>

        <ul className="hidden md:flex items-center gap-8 font-body text-sm">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  `transition-colors hover:text-primary ${
                    isActive ? "text-primary font-semibold" : "text-ink/70"
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <NavLink
          to="/book"
          className="hidden md:inline-flex items-center rounded-full bg-primary text-paper text-sm font-semibold px-5 py-2.5 hover:bg-primary-dark transition-colors"
        >
          Book Appointment
        </NavLink>

        <button
          className="md:hidden p-2 -mr-2"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <div className="w-6 flex flex-col gap-1.5">
            <motion.span
              className="h-0.5 bg-ink block"
              animate={{ rotate: open ? 45 : 0, y: open ? 6 : 0 }}
            />
            <motion.span className="h-0.5 bg-ink block" animate={{ opacity: open ? 0 : 1 }} />
            <motion.span
              className="h-0.5 bg-ink block"
              animate={{ rotate: open ? -45 : 0, y: open ? -6 : 0 }}
            />
          </div>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden border-t border-line bg-paper"
          >
            {links.map((l) => (
              <li key={l.to} className="border-b border-line last:border-0">
                <NavLink
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="block px-6 py-4 text-ink/80"
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
