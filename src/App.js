import React from "react";
import "./App.css";

import Checkout from './pages/checkout';
import Navbar from "./Component/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contect from "./pages/Contect"
// 1. Added 'Routes' and 'BrowserRouter' to the import
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

function App() {
 

  return (
    // 2. Wrap the content in <Router> to enable routing features
    <Router>
      <div className="min-h-screen bg-[#e9e1cf] flex flex-col">
        <Navbar/>
        {/* 3. Routes should sit at a high level, not inside a button */}
        <Routes>
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/" element={<Home />} />
           <Route path="/About" element={<About />} />
            <Route path="/Contect" element={<Contect />} />
             <Route path="/Navbar" element={<Navbar />} />

        </Routes>

      </div>
    </Router>
  );
}

export default App;