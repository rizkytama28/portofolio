// components/Contact.tsx
import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6 md:px-12 text-center">
        <h2 className="text-4xl font-bold mb-4">Hubungi Saya</h2>
        <p className="text-xl text-gray-300 mb-8">
          Saya terbuka untuk kesempatan baru. Jangan ragu untuk menghubungi saya!
        </p>
        <a 
          href="mailto:emailanda@example.com" 
          className="bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 px-8 rounded-lg text-lg transition duration-300"
        >
          Kirim Email
        </a>
        <div className="mt-12 flex justify-center gap-8">
            <a href="https://github.com/rizkytama28" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition">GitHub</a>
            <a href="https://www.linkedin.com/in/rizkytama-david-a1197b376/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition">LinkedIn</a>
        </div>
      </div>
    </section>
  );
};

export default Contact;