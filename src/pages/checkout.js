// src/Checkout.js

import React from "react";
import bookCover from "../asset/image.png";

function Checkout() {
  return (
    <div>
      <div className="max-w-6xl mx-auto p-5 lg:p-25 bg-white font-sans text-gray-800">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
    
    <div className="flex justify-center md:justify-end">
      <div className="w-full max-w-md shadow-2xl overflow-hidden rounded-sm transition-transform hover:scale-[1.01]">
        <img 
         src={bookCover} // 2. Use the imported variable here
          alt="Almost Home Book Cover" 
           className="w-full h-auto object-cover"
        />
      </div>
    </div>

    <div className="flex flex-col space-y-6">
      
      <header className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold tracking-widest uppercase text-gray-900">
          Almost Home
        </h1>
        <p className="text-sm md:text-base font-semibold tracking-widest uppercase text-gray-600">
          Dharma, Social Change and the Power of Love
        </p>
        <p className="text-xs text-gray-500 uppercase">
           THIBAUT MEURISSE
        </p>
      </header>

      <div className="text-xl font-medium text-gray-700">
        RS. 413.00 
      </div>

      <div className="space-y-4">
        <div className="flex items-center border border-gray-300 w-max">
          <button className="px-4 py-2 hover:bg-gray-100 border-r border-gray-300 transition-colors">-</button>
          {/* <input type="text" value="1" className="w-12 text-center focus:outline-none" readonly> */}
          <button className="px-4 py-2 hover:bg-gray-100 border-l border-gray-300 transition-colors">+</button>
        </div>

        <button className="w-full md:w-3/4 py-4 px-6 border border-red-400 text-red-500 font-bold uppercase tracking-widest hover:bg-red-50 transition-colors">
          Add to Cart — ₹413 
        </button>
      </div>

      <div className="border-t border-gray-200 mt-8 pt-4">
        <details open className="group">
          <summary className="flex justify-between items-center cursor-pointer list-none py-2">
            <span className="text-xs font-bold uppercase tracking-wider">Description</span>
            <span className="transition group-open:rotate-180">
              <svg fill="none" height="24"    viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
            </span>
          </summary>
          <div className="text-gray-600 text-sm leading-relaxed pt-2 pb-4">
           A dopamine detox involves temporarily pausing high-stimulation habits like social media and gaming. By removing instant gratification, you "reset" your brain’s reward receptors, reclaiming focus, discipline, and the ability to enjoy slower, meaningful tasks.
            <span className="text-gray-400 underline cursor-pointer">Read more</span>
          </div>
        </details>

        <details className="group border-t border-gray-200">
          <summary className="flex justify-between items-center cursor-pointer list-none py-4">
            <span className="text-xs font-bold uppercase tracking-wider">Format Details</span>
            
            <span className="transition group-open:rotate-180">
              <svg fill="none" height="24"   viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
            </span>
          </summary>
          <div className="text-gray-600 text-sm leading-relaxed pt-2 pb-4">
                                      A dopamine detox involves temporarily abstaining from high-stimulation triggers—like social media, gaming, and junk food—to reset your brain's reward system, improve focus, and reclaim pleasure in simple, low-stimulation activities.

            <span className="text-gray-400 underline cursor-pointer">Read more</span>
        </div>
        </details>

        <div className="border-t border-gray-200 py-4 flex items-center space-x-2 cursor-pointer hover:text-gray-500 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path   d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path></svg>
          <span className="text-xs font-bold uppercase tracking-wider">Share</span>
        </div>
      </div>

    </div>
  </div>
</div>
<footer className="bg-stone-200 py-16 px-6 mt-10">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-serif mb-4">Never miss a chapter.</h2>
          <p className="mb-6 text-stone-600">Join our newsletter for weekly curated lists and exclusive author interviews.</p>
          <form className="flex flex-col sm:flex-row gap-2" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-4 py-3 rounded-lg border-none focus:ring-2 focus:ring-amber-500 outline-none"
            />
            <button className="bg-stone-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-stone-800 transition">
              Subscribe
            </button>
          </form>
          <p className="mt-8 text-xs text-stone-400">© 2026  Books.Com. Nimanshu Patel.</p>
        </div>
      </footer>
    </div>
  );
}

export default Checkout;