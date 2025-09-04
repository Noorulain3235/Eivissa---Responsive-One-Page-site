import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "HOME", path: "#hero" },
    { name: "SERVICES", path: "#services" },
    { name: "ABOUT US", path: "#about" },
    { name: "TESTIMONIALS", path: "#testimonials" },
    { name: "PORTFOLIO", path: "#portfolio" },
    { name: "EVENTS", path: "#event" },
    { name: "PRICING", path: "#pricing" },
    { name: "CONTACT", path: "#contact" },
  ];

  return (
    <nav className="bg-[#1e293b] shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          className="text-white text-2xl font-medium md:ml-32 tracking-wide"
        >
          EIVISSA<span className="text-amber-400">!</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.path}
              className="text-white text-sm hover:text-amber-400 transition"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col justify-between w-7 h-6"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span
            className={`block h-0.5 bg-white transition ${
              isOpen ? "rotate-45 translate-y-2" : ""
            }`}
          ></span>
          <span
            className={`block h-0.5 bg-white transition ${
              isOpen ? "opacity-0" : ""
            }`}
          ></span>
          <span
            className={`block h-0.5 bg-white transition ${
              isOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          ></span>
        </button>
      </div>

      {/* Mobile Dropdown with Animation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#1e293b] border-t border-gray-600 overflow-hidden"
          >
            {links.map((link) => (
              <a
                key={link.name}
                href={link.path}
                className="block px-4 py-3 text-white hover:bg-gray-800 hover:text-amber-400 transition"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
