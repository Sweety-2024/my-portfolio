import React, { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-slate-900 px-6 py-4 font-semibold fixed top-0 left-0 w-full z-50">
      <div className="flex justify-between items-center">
        
        {/* Logo */}
        <div className="text-xl">
          <span className="text-indigo-400">S</span>
          <span className="text-white">weety</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex text-white gap-6 items-center">
          <li><a href="#home" className="hover:text-indigo-400">Home</a></li>
          <li><a href="#about" className="hover:text-indigo-400">About</a></li>
          <li><a href="#project" className="hover:text-indigo-400">Project</a></li>
          <li><a href="#skills" className="hover:text-indigo-400">Skills</a></li>
          <li><a href="#contact" className="hover:text-indigo-400">Contact</a></li>
          <li>
            <a href="/resume_sweety.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-indigo-400 px-3 py-1 rounded
             hover:bg-indigo-400 hover:text-black transition">Resume</a> </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="text-white text-3xl md:hidden"
          onClick={() => setOpen(!open)}>
          {open ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden flex flex-col gap-4 mt-6 text-white">
          <li><a onClick={() => setOpen(false)} href="#home">Home</a></li>
          <li><a onClick={() => setOpen(false)} href="#about">About</a></li>
          <li><a onClick={() => setOpen(false)} href="#project">Project</a></li>
          <li><a onClick={() => setOpen(false)} href="#skills">Skills</a></li>
          <li><a onClick={() => setOpen(false)} href="#contact">Contact</a></li>
          <li>
            <a
              href="/resume_sweety.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-indigo-400 px-3 py-2 rounded w-fit
             hover:bg-indigo-400 hover:text-black transition">
              Resume
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
