import React from 'react';
import { Link } from 'react-router-dom';
// 1. Importing the specific file from assets
import bookCover from '../asset/image.png'; 

// 2. Remove 'image' from the props if you want to use the imported one above
const BookCard = ({ handleCheckout }) => {
  return (
    <main className="flex-grow flex justify-center items-center p-6 bg-gray-100 min-h-screen">
      <div className="w-72 bg-[#fdfbf7] p-6 rounded-xl shadow-2xl text-center border border-gray-100">
        
        {/* Book Cover Image Container */}
        <div className="rounded-lg overflow-hidden border-4 border-teal-100 shadow-sm mb-4">
          <img
            src={bookCover} // 3. Use the imported variable name here
            alt="The Count of Monte Cristo"
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Book Details */}
        <div className="space-y-1 mb-6">
          <h2 className="text-xl font-serif font-bold text-slate-700 leading-tight">
            The Detox of Dopamin
          </h2>
          <p className="text-md text-slate-500 font-medium">
            THIBAUT MEURISSE
          </p>
          
          <div className="flex justify-center items-center py-1">
            {[...Array(4)].map((_, i) => (
              <span key={i} className="text-orange-400 text-xl">★</span>
            ))}
            <span className="text-gray-300 text-xl">★</span>
          </div>

          <div className="flex justify-center items-baseline space-x-2">
            <span className="text-2xl font-bold text-red-600">₹413</span>
            <span className="text-lg text-gray-400 line-through">₹599</span>
          </div>
        </div>

        <Link
          to="/checkout"
          onClick={handleCheckout}
          className="block w-full bg-slate-700 text-white py-3 rounded-md text-lg font-semibold hover:bg-slate-800 active:scale-95 transition duration-200 shadow-md"
        >
          Check Out
        </Link>
      </div>

    

    </main>
  );
};

export default BookCard;