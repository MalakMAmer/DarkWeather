import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import Button from "./Button";
import { useNavigate } from "react-router-dom"
import SignUP from "../pages/SignUP";



function Nav() {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
        <div  className={` fixed top-2 left-1/2 transform -translate-x-1/2 w-11/12 
        px-10 shadow-md z-[99999] rounded-3xl transition-all ease-in-out
        ${scrolled ? "bg-black/90 backdrop-blur-xl" : "bg-transparent"}`}
        >
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <NavLink to="/" className="hover:text-[var(--accent-cyan)] transition duration-200 font-display text-2xl" active="text-[var(--accent-cyan)]">
            Dark Weather
          </NavLink>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8 font-heading uppercase text-sm tracking-wide">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `relative transition duration-200 hover:text-[var(--accent-cyan)] 
                ${
                  isActive
                    ? "text-[var(--accent-cyan)] after:absolute after:bottom-[-5px] after:left-0 after:w-full after:h-[2px] after:bg-[var(--accent-cyan)] after:rounded-full"
                    : "text-white/70"
                }`
              }
            >
              Home
            </NavLink>
            <NavLink to="/download" 
              className={({ isActive }) =>
                  `relative transition duration-200 hover:text-[var(--accent-cyan)] 
                  ${
                    isActive
                      ? "text-[var(--accent-cyan)] after:absolute after:bottom-[-5px] after:left-0 after:w-full after:h-[2px] after:bg-[var(--accent-cyan)] after:rounded-full"
                      : "text-white/70"
                  }`
                }
              >
                Download App
            </NavLink>
            <NavLink to="/contact" 
              className={({ isActive }) =>
                `relative transition duration-200 hover:text-[var(--accent-cyan)] 
                ${
                  isActive
                    ? "text-[var(--accent-cyan)] after:absolute after:bottom-[-5px] after:left-0 after:w-full after:h-[2px] after:bg-[var(--accent-cyan)] after:rounded-full"
                    : "text-white/70"
                }`
              }
            >
                Contact
              </NavLink>
          </nav>

          <div className="hidden md:block">
            <Button onClick={()=> navigate("/signup")}/>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col gap-1.5"
            aria-label="Toggle menu"
          >
            <span className="w-6 h-0.5 bg-white"></span>
            <span className="w-6 h-0.5 bg-white"></span>
            <span className="w-6 h-0.5 bg-white"></span>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <ul className="absolute top-20 right-6 bg-black/90 text-white p-6 flex flex-col gap-4 rounded-xl shadow-lg md:hidden bg-opacity-90 backdrop-blur-4xl transition-all duration-300 border-4 border-[var(--accent-cyan)]/50">
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/download">Download App</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
            <li><Button /></li>
          </ul>
        )}
      </div>
    
  );
}

export default Nav;
