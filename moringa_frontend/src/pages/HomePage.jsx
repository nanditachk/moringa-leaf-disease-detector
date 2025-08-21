// src/pages/HomePage.jsx
import React from "react";

export default function HomePage() {
  return (
    <div className="bg-[#f5f0e1] text-gray-800 font-sans min-h-screen p-6">

      {/* Hero Section */}
      <section className="bg-green-50 rounded-xl shadow-lg p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 mb-8 animate-fadeIn">
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-5xl font-extrabold text-green-800 mb-4">
            Moringa: <span className="text-emerald-600">The Underestimated Superfood</span>
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            Celebrated as a powerhouse of nutrition, <span className="font-semibold">Moringa oleifera </span> 
            has been valued for centuries in India and around the world. Yet, its potential in 
            <span className="font-semibold text-green-700"> AI-driven agriculture</span> remains untapped.
          </p>
        </div>
        <img
          src="/assets/moringa-hero.jpg"
          alt="Fresh moringa leaves"
          className="w-full md:w-1/2 rounded-2xl shadow-xl transform hover:scale-105 transition duration-500"
        />
      </section>

      {/* What is Moringa */}
      <section className="bg-white rounded-xl shadow-lg flex flex-col md:flex-row items-center gap-8 p-8 md:p-16 mb-8 animate-fadeIn delay-200">
        <img
          src="/assets/moringa-bowl.jpg"
          alt="Moringa leaves and powder"
          className="w-full md:w-1/2 rounded-2xl shadow-lg transform hover:scale-105 transition duration-500"
        />
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold text-green-700 mb-4">
            What is Moringa?
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            <span className="font-semibold">Moringa (Moringa oleifera)</span> is a fast-growing, drought-resistant
            tree native to tropical and subtropical regions. Known as the
            <span className="font-semibold"> “drumstick tree”</span> in India, it offers leaves, pods, and seeds rich
            in vitamins, minerals, and antioxidants.
          </p>
        </div>
      </section>

      {/* Significance in India & World */}
      <section className="bg-green-50 rounded-xl shadow-lg p-8 md:p-16 mb-8 animate-fadeIn delay-400">
        <h2 className="text-3xl font-bold text-green-700 mb-4">
          Significance in India & Worldwide
        </h2>
        <div className="flex flex-col md:flex-row items-center gap-8">
          <p className="text-lg text-gray-700 max-w-xl leading-relaxed">
            In India, moringa is widely cultivated in states like <span className="font-semibold">Tamil Nadu</span>,
            <span className="font-semibold"> Andhra Pradesh</span>, and <span className="font-semibold">Karnataka</span>.  
            Globally, it thrives in tropical regions across Asia, Africa, and Latin America, making it one of the most versatile crops in the world.
          </p>
          <img
            src="/assets/world-map.jpg"
            alt="Moringa growth regions map"
            className="w-full md:w-1/2 rounded-2xl shadow-lg transform hover:scale-105 transition duration-500"
          />
        </div>
      </section>

    </div>
  );
}
