import React from "react";
import { Link, NavLink } from "react-router-dom";
import { Mail } from "lucide-react";
import { SiFacebook, SiInstagram, SiLinkedin , SiGithub } from "react-icons/si";

function Footer() {
  return (
    <footer className="bg-black/90 backdrop-blur-xl text-white/80 py-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
        {/* Logo + Tagline */}
        <div>
          <h2 className="text-2xl font-display text-white font-semibold">
            Dark Weather
          </h2>
          <p className="text-sm text-white/60 mt-1">
            Stay updated with the world’s weather in one glance.
          </p>
        </div>

        {/* Nav Links */}
        <div className="flex flex-wrap justify-center gap-6 font-heading uppercase text-xs tracking-wide">
          <NavLink
            to="/"
            className="hover:text-[var(--accent-cyan)] transition duration-200"
          >
            Home
          </NavLink>
          <NavLink
            to="/download"
            className="hover:text-[var(--accent-cyan)] transition duration-200"
          >
            Download App
          </NavLink>
          <NavLink
            to="/contact"
            className="hover:text-[var(--accent-cyan)] transition duration-200"
          >
            Contact
          </NavLink>
          <NavLink
            to="/signup"
            className="hover:text-[var(--accent-cyan)] transition duration-200"
          >
            SignUp
          </NavLink>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4 justify-center">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--accent-cyan)] transition duration-200"
          >
            <SiGithub size={20} />
          </a>
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--accent-cyan)] transition duration-200"
          >
            <SiLinkedin size={20} />
          </a>
          <a
            href="mailto:darkweather@gmail.com"
            className="hover:text-[var(--accent-cyan)] transition duration-200"
          >
            <Mail size={20} />
          </a>
          <a
            href="https://facebook.com/"
            className="hover:text-[var(--accent-cyan)] transition duration-200"
          >
            <SiFacebook size={20} />
          </a>
          <a
            href="https://instgram.com/"
            className="hover:text-[var(--accent-cyan)] transition duration-200"
          >
            <SiInstagram size={20} />
          </a>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="text-center text-xs text-white/50 mt-8 border-t border-white/10 pt-4">
        <Link to="/copyrights" className="text-[var(--accent-cyan)]">© {new Date().getFullYear()} Dark Weather.</Link> All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
