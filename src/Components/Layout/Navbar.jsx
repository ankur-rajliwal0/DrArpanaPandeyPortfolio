import React, { useState } from "react";
import {
  HiOutlineMenuAlt3,
  HiX,
  HiOutlinePhone,
  HiOutlineCalendar,
} from "react-icons/hi";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Expertise", link: "#expertise" },
    { name: "Procedures", link: "#procedures" },
    { name: "Research", link: "#research" },
    { name: "Contact", link: "#contact" },
  ];

  return (
    <>
      {/* =====================================================
          TOP ANNOUNCEMENT BAR
      ===================================================== */}
      <div className="fixed left-0 top-0 z-[60] w-full bg-teal-700 text-white">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

          {/* Left Content */}
          <div className="flex items-center gap-2 text-[10px] font-medium sm:text-xs">

            {/* Pulse Dot */}
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
            </span>

            <span>
              Specialized Gastroenterology Care
            </span>

            <span className="hidden text-teal-200 sm:inline">
              •
            </span>

            <span className="hidden text-teal-100 sm:inline">
              Advanced Endoscopy & Digestive Health
            </span>
          </div>

          {/* Right Contact */}
          <a
            href="tel:6378428488"
            className="hidden items-center gap-1.5 text-xs font-semibold transition hover:text-teal-100 sm:flex"
          >
            <HiOutlinePhone className="text-sm" />

            6378428488
          </a>
        </div>
      </div>

      {/* =====================================================
          MAIN NAVBAR
      ===================================================== */}
      <header className="fixed left-0 top-9 z-50 w-full border-b border-slate-100 bg-white/95 backdrop-blur-md">

        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

          {/* Logo */}
          <a
            href="#home"
            className="group"
          >
            <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Dr. Arpana Pandey
            </h1>

            <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-teal-600 sm:text-xs">
              Consultant Gastroenterologist
            </p>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.link}
                className="
                  relative py-2 text-sm font-medium text-slate-600
                  transition duration-300 hover:text-teal-600
                  after:absolute after:bottom-0 after:left-0
                  after:h-[2px] after:w-0 after:bg-teal-600
                  after:transition-all after:duration-300
                  hover:after:w-full
                "
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <a
              href="tel:6378428488"
              className="
                flex items-center gap-2 rounded-full
                bg-teal-600 px-5 py-3 text-sm font-semibold text-white
                shadow-md shadow-teal-600/20
                transition duration-300
                hover:-translate-y-0.5 hover:bg-teal-700
              "
            >
              <HiOutlineCalendar className="text-lg" />

              Book Consultation
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="
              flex h-11 w-11 items-center justify-center
              rounded-lg border border-slate-200
              text-slate-700 transition
              hover:border-teal-500 hover:text-teal-600
              lg:hidden
            "
            aria-label="Toggle navigation"
          >
            {menuOpen ? (
              <HiX className="text-2xl" />
            ) : (
              <HiOutlineMenuAlt3 className="text-2xl" />
            )}
          </button>
        </div>

        {/* =================================================
            MOBILE MENU
        ================================================= */}
        <div
          className={`overflow-hidden border-t border-slate-100 bg-white transition-all duration-300 lg:hidden ${
            menuOpen
              ? "max-h-[500px] opacity-100"
              : "max-h-0 opacity-0"
          }`}
        >
          <nav className="mx-auto max-w-7xl px-5 py-5 sm:px-8">

            <div className="flex flex-col">

              {navLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.link}
                  onClick={() => setMenuOpen(false)}
                  className="
                    border-b border-slate-100 py-4
                    text-sm font-medium text-slate-700
                    transition hover:text-teal-600
                  "
                >
                  {item.name}
                </a>
              ))}

              {/* Mobile CTA */}
              <a
                href="tel:6378428488"
                onClick={() => setMenuOpen(false)}
                className="
                  mt-5 flex items-center justify-center gap-2
                  rounded-full bg-teal-600 px-5 py-3.5
                  text-sm font-semibold text-white
                  transition hover:bg-teal-700
                "
              >
                <HiOutlinePhone className="text-lg" />

                Book Consultation
              </a>

            </div>
          </nav>
        </div>

      </header>
    </>
  );
}

export default Navbar;