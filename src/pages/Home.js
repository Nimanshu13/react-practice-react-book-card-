import React from 'react';
import { Link } from 'react-router-dom';
const Home = (handleCheckout) => {
  return (
    <div className="bg-stone-50 text-stone-900 font-sans min-h-screen">
      
      {/* --- STICKY NAVBAR --- */}
     

      {/* Hero Section - Added pt-16 to offset the 16-unit high fixed navbar  */}
       <section className="relative pt-16 h-[85vh] flex items-center justify-center bg-stone-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=2000" 
            alt="Library Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 text-center px-6 max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-serif mb-6">
            Escape into a <span className="italic text-amber-400">new world.</span>
          </h1>
          <p className="text-lg md:text-xl text-stone-300 mb-8">
            Discover your next favorite story among our curated collection of over 50,000 titles.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-3 px-8 rounded-full transition duration-300">
              Browse Catalog
            </button>
            <button className="border border-white hover:bg-white hover:text-stone-900 py-3 px-8 rounded-full transition duration-300">
              Join the Club
            </button>
          </div>
        </div>
      </section>

       {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-20"> 
        
        {/* Popular Genres */}
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-serif">Explore Genres</h2>
            <p className="text-stone-500">What's your mood today?</p>
          </div>
          <button type="button" className="text-amber-700 font-semibold hover:underline">
            View All &rarr;
          </button>
        </div> 

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['Fiction', 'Sci-Fi', 'Mystery', 'History'].map((genre) => (
            <div key={genre} className="group relative h-40 rounded-xl overflow-hidden cursor-pointer">
              <div className="absolute inset-0 bg-stone-800/40 group-hover:bg-stone-800/20 transition-all z-10"></div>
              <img 
                src={`https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400&sig=₹{genre}`} 
                className="w-full h-full object-cover" 
                alt={genre} 
              />
              <span className="absolute bottom-4 left-4 text-white font-bold text-lg z-20">{genre}</span>
            </div>
          ))}
        </div>

        {/* Trending Section */}
        <div className="mt-24">
          <h2 className="text-3xl font-serif mb-10">Trending Now</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "The Silent Echo", author: "Elena Thorne", price: "₹1,322", img: "https://m.media-amazon.com/images/I/61rUTqiM8cL._SY466_.jpg" },
              { title: "Morning Light", author: "Marcus Wright", price: "₹999", img: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400" },
              { title: "Forgotten Realms", author: "Sarah Jenkins", price: "₹2,000", img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400" },
              { title: "The Art of Focus", author: "David Goggins", price: "₹,2999", img: "https://images.unsplash.com/photo-1589998059171-988d887df646?auto=format&fit=crop&q=80&w=400" }
            ].map((book, index) => (
              <div key={index} className="space-y-4 group">
                <div className="aspect-[2/3] bg-stone-200 rounded-lg shadow-md group-hover:shadow-xl transition-shadow overflow-hidden">
                  <img src={book.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt={book.title} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{book.title}</h3>
                  <p className="text-stone-500">{book.author}</p>
                  <p className="text-amber-700 font-bold mt-2">{book.price}</p>
                 <Link
  to="/checkout"
  onClick={handleCheckout}
  className="flex justify-center items-center w-full bg-slate-700 text-white py-3 rounded-md text-lg font-semibold hover:bg-slate-800 active:scale-95 transition duration-200 shadow-md"
>
  Check Out
</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer / Newsletter */}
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
};

export default Home;