// components/Hero.tsx
import React from 'react';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="text-center px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-teal-500">
          Halo, Saya John Doe
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8">
          Seorang Web Developer dengan passion untuk membuat aplikasi web yang modern dan intuitif.
        </p>
        <a 
          href="#projects" 
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg text-lg transition duration-300 transform hover:scale-105"
        >
          Lihat Karya Saya
        </a>
      </div>
    </section>
  );
};

export default Hero;