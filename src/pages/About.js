import React from "react";
import pic from "../asset/pic.png";

function Checkout() {
  return (
  

<div className="bg-gray-100">

{/* <!-- Header --> */}


{/* <!-- About Section --> */}
<section className="container mx-auto px-6 py-12">
  <div className="grid md:grid-cols-2 gap-10 items-center">

    {/* <!-- Image --> */}
    <div>
      <img src={pic}
       alt="Almost Home Book Cover" 
           className="w-full h-auto object-cover"/>
    </div>

    {/* <!-- Content --> */}
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-4">
        Our Mission
      </h2>

      <p className="text-gray-600 mb-4 leading-relaxed">
        We believe that technology can transform ideas into reality. 
        Our journey started with a simple dream — to build creative 
        digital experiences that inspire people and make life easier.
      </p>

      <p className="text-gray-600 mb-6 leading-relaxed">
        Every line of code we write is driven by passion, learning, 
        and the desire to grow every single day.
      </p>

      <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition">
        Learn More
      </button>
    </div>

  </div>
</section>

{/* <!-- Motivation Section --> */}
<section className="bg-indigo-600 text-white py-12">
  <div className="container mx-auto text-center px-6">
    
    <h2 className="text-3xl font-bold mb-6">
      Our Motivation
    </h2>

    <p className="max-w-3xl mx-auto text-lg">
      “Success is not about being the best. It's about being better than 
      you were yesterday. Keep learning, keep building, and never stop 
      chasing your dreams.”
    </p>

  </div>
</section>

{/* <!-- Team Section --> */}
<section className="container mx-auto px-6 py-12">

  <h2 className="text-3xl font-bold text-center mb-10">
    Our Values
  </h2>

  <div className="grid md:grid-cols-3 gap-8 text-center">

    <div className="bg-white p-6 rounded-xl shadow">
      <h3 className="text-xl font-bold mb-2">Innovation</h3>
      <p className="text-gray-600">We constantly explore new ideas and technologies.</p>
    </div>

    <div className="bg-white p-6 rounded-xl shadow">
      <h3 className="text-xl font-bold mb-2">Growth</h3>
      <p className="text-gray-600">Learning every day helps us move forward.</p>
    </div>

    <div className="bg-white p-6 rounded-xl shadow">
      <h3 className="text-xl font-bold mb-2">Impact</h3>
      <p className="text-gray-600">We build solutions that make people's lives better.</p>
    </div>

  </div>

</section>

{/* <!-- Footer --> */}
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