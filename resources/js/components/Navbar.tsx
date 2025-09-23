import React, { useState } from "react";

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md fixed top-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-[#1e88c9] flex items-center justify-center text-white font-bold">DR</div>
          <div>
            <h1 className="text-xl font-semibold">HikmahMedical</h1>
            <p className="text-sm text-slate-500">Master FCPS & MRCP Fast</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className={`md:flex items-center gap-6 text-sm ${menuOpen ? "flex flex-col absolute top-full left-0 w-full bg-white shadow-md md:shadow-none md:flex-row md:relative md:w-auto" : "hidden md:flex"}`}>
          <a className="hover:text-indigo-600 px-4 py-2" href="#hero" onClick={() => setMenuOpen(false)}>Home</a>
          <a className="hover:text-indigo-600 px-4 py-2" href="#courses" onClick={() => setMenuOpen(false)}>Courses</a>
          <a className="hover:text-indigo-600 px-4 py-2" href="#instructors" onClick={() => setMenuOpen(false)}>Instructors</a>
          <a className="hover:text-indigo-600 px-4 py-2" href="#schedule" onClick={() => setMenuOpen(false)}>Schedule</a>
          <a className="hover:text-indigo-600 px-4 py-2" href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <a className="bg-[#00a6f4] hover:bg-[#0091db] text-white px-4 py-2 rounded-sm shadow-sm text-sm" href="#enroll" onClick={() => setMenuOpen(false)}>Enroll</a>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 rounded-md bg-slate-100 text-xl font-bold"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
