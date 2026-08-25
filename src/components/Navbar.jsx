"use client";

import { useState, useEffect } from "react";
import { FiDownload, FiMoon } from "react-icons/fi";

const navLinks = [
  "Home",
  "About",
  "Skills",
  "Experience",
  "Projects",
  "Education",
  "Contact",
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("Home");

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-100px 0px -60% 0px",
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          const active = navLinks.find((link) => link.toLowerCase() === id);
          if (active) setActiveSection(active);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    navLinks.forEach((link) => {
      const section = document.getElementById(link.toLowerCase());
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
      <div className="relative flex items-center justify-between px-10 py-4">

        {/* Logo */}
        <a href="#home">
          <span className="bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-4xl font-bold text-transparent">
            SM
          </span>
        </a>

        {/* Menu Tengah */}
        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-10 md:flex">
          {navLinks.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setActiveSection(item)}
              className={`relative text-[17px] font-semibold transition ${
                item === activeSection
                  ? "text-orange-600"
                  : "text-slate-700 hover:text-orange-600"
              }`}
            >
              {item}

              {item === activeSection && (
                <span className="absolute -bottom-3 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-orange-600" />
              )}
            </a>
          ))}
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-4">
          

          <a
            href="https://drive.google.com/file/d/12lsSs-Je3CGsZAnfLe3Dxg_HcSQbPLRa/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-700 md:flex"
          >
            <FiDownload size={16} />
            Download CV
          </a>

          <button className="rounded-full bg-slate-100 p-3 text-slate-600 transition hover:bg-slate-200">
            <FiMoon size={18} />
          </button>
        </div>

      </div>
    </nav>
  );
}