import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Bookslogo from "../asset/Bookslogo.png";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Branding Link - Logo sizing added here */}
        <Link to="/" className="flex items-center">
          <img 
            src={Bookslogo} 
            alt="Books Logo" 
            className="h-10 w-auto object-contain" // Limits height to 40px
          />
        </Link>

        {/* Desktop Navigation Menu */}
        <div className="hidden md:flex space-x-8 text-sm font-medium text-stone-900">
          <Link to="/" className="hover:text-amber-700 transition">Home</Link>
          <Link to="/books" className="hover:text-amber-700 transition">Books</Link>
          <Link to="/about" className="hover:text-amber-700 transition">About</Link>
          <Link to="/contact" className="hover:text-amber-700 transition">Contact</Link>
       
        </div>

        {/* Desktop CTA Button */}
        <div className="hidden md:block">
          <Link 
            to="/Account" 
            className="bg-stone-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-stone-800 transition"
          >
            Sign In
          </Link>
        </div>

        {/* Mobile Menu Button (Hamburger) */}
        <div className="md:hidden flex items-center">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="text-stone-900 focus:outline-none"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-stone-200 px-6 py-4 space-y-4 flex flex-col">
          <Link to="/" onClick={() => setIsOpen(false)} className="text-stone-900 hover:text-amber-700">Home</Link>
          <Link to="/books" onClick={() => setIsOpen(false)} className="text-stone-900 hover:text-amber-700">Books</Link>
          <Link to="/about" onClick={() => setIsOpen(false)} className="text-stone-900 hover:text-amber-700">About</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="text-stone-900 hover:text-amber-700">Contact</Link>
          <hr className="border-stone-100" />
          <Link 
            to="/signin" 
            onClick={() => setIsOpen(false)}
            className="bg-stone-900 text-white px-5 py-2 rounded-full text-center text-sm font-medium"
          >
            Sign In
          </Link>
        </div>
      )}
    </nav>
    
  );
}

export default Navbar;