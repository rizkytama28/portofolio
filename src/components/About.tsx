// components/About.tsx
import React from 'react';
import Image from 'next/image';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6 md:px-12">
        <h2 className="text-4xl font-bold text-center mb-12">Tentang Saya</h2>
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/3">
             {/* Ganti 'profile.jpg' dengan nama file gambar Anda di folder /public */}
            <Image 
              src="/profile.jpg" 
              alt="Foto Profil John Doe" 
              width={300} 
              height={300}
              className="rounded-full mx-auto shadow-lg"
            />
          </div>
          <div className="md:w-2/3 text-lg text-gray-300">
            <p className="mb-4">
              Saya adalah seorang web developer yang bersemangat dalam menciptakan solusi digital yang efisien dan menarik. Dengan pengalaman lebih dari 3 tahun, saya memiliki keahlian dalam tumpukan teknologi modern seperti React, Next.js, dan Node.js.
            </p>
            <p className="mb-4">
              Saya selalu antusias untuk mempelajari hal-hal baru dan berkolaborasi dalam tim untuk membangun produk yang luar biasa. Di luar coding, saya suka membaca buku tentang teknologi dan berkontribusi pada proyek open-source.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;