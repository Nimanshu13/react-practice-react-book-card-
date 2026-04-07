import React from 'react'

export default function Contact() {
  return (
    <div>
         <div className="bg-gradient-to-r from-white min-h-screen flex items-center justify-center">

      <div className="bg-blue-300 shadow-2xl rounded-2xl p-10 max-w-4xl w-full">

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Let's Connect 🚀</h1>

          <p className="text-gray-500 mt-2">
            Every great journey starts with a conversation.
            Send us a message and let's build something amazing together.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* Contact Info */}
          <div className="space-y-6">

            <h2 className="text-2xl font-semibold text-indigo-600">
              Stay Motivated 💡
            </h2>

            <p className="text-gray-600">
              Success is built with consistency and collaboration.
              If you have an idea, project, or question — reach out!
            </p>

            <div className="space-y-3 text-gray-700">
              <p>📧 Email: contact@example.com</p>
              <p>📍 Location: Ahmedabad, India</p>
              <p>🌐 Website: www.yourwebsite.com</p>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-3">

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600 transition"
              >
                LinkedIn
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition"
              >
                Twitter
              </a>

              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition"
              >
                GitHub
              </a>

            </div>
          </div>

          {/* Contact Form */}
          <form className="space-y-4">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition font-semibold"
            >
              Send Message
            </button>

          </form>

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
  )
}
