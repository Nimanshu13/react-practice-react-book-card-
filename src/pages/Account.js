import React from 'react'

export default function Account() {
  return (
    <div>
      <div>
      <h1> Acoount </h1>  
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
  )
}
