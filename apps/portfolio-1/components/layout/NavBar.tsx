"use client";

import { useState } from "react";
import Link from "next/link";

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav shadow-sm">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 h-16">
        <Link 
          href="/" 
          className="text-xl font-bold tracking-tighter text-slate-900 font-headline uppercase"
        >
          ALCHIE.CC
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8 font-headline font-medium text-sm tracking-tight">
          <Link href="#about" className="text-slate-600 hover:text-amber-500 transition-all">About</Link>
          <Link href="#projects" className="text-slate-600 hover:text-amber-500 transition-all">Projects</Link>
          <Link href="#contact" className="text-slate-600 hover:text-amber-500 transition-all">Contact</Link>
          <Link 
            href="/resume.pdf" 
            className="bg-primary text-on-primary px-5 py-2 rounded-lg hover:opacity-90 transition-all active:scale-95"
          >
            Resume
          </Link>
        </div>

        {/* Mobile Menu Icon */}
        <button 
          className="md:hidden text-on-surface"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="material-symbols-outlined">
            {isMenuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-lg border-t border-slate-100 p-6 flex flex-col space-y-4 font-headline">
          <Link href="#about" onClick={() => setIsMenuOpen(false)} className="text-slate-600 hover:text-amber-500 transition-all">About</Link>
          <Link href="#projects" onClick={() => setIsMenuOpen(false)} className="text-slate-600 hover:text-amber-500 transition-all">Projects</Link>
          <Link href="#contact" onClick={() => setIsMenuOpen(false)} className="text-slate-600 hover:text-amber-500 transition-all">Contact</Link>
          <Link 
            href="/resume.pdf" 
            onClick={() => setIsMenuOpen(false)}
            className="bg-primary text-on-primary px-5 py-3 rounded-lg text-center font-bold"
          >
            Resume
          </Link>
        </div>
      )}
    </nav>
  );
}
