import React from 'react'
// import { BrowserRouter as  Link } from 'react-router-dom';
import { Link } from 'react-router-dom';
function Navbar() {
  return (
    <div>
       {/* Header */}
        <header className="bg-blue-600">
          <h1 className="text-2xl font-bold py-3 text-center text-black">
            BOOKS
          </h1>
            <nav className="flex gap-4 p-4 bg-blue-600 shadow justify-center">
      <Link to="/" className="hover:text-white  text-black">Home</Link>
      <Link to="/about" className="hover:text-white">About</Link>
      <Link to="/contact" className="hover:text-white">Contact</Link>
    </nav>
        
        </header>
    </div>
  )
}
export default Navbar;
