// components/Projects.tsx
import React from 'react';
import Image from 'next/image';

const projectData = [
  {
    title: "Website E-commerce",
    description: "Platform e-commerce modern dengan fitur keranjang belanja, pembayaran, dan manajemen produk.",
    image: "/1.jpg", // Simpan gambar di folder /public
    tags: ["Next.js", "Tailwind CSS", "Stripe"],
    link: "#"
  },
  {
    title: "Aplikasi Manajemen Tugas",
    description: "Aplikasi task manager interaktif dengan fungsionalitas drag-and-drop dan otentikasi pengguna.",
    image: "/2.jpg",
    tags: ["React", "Firebase", "MUI"],
    link: "#"
  },
  {
    title: "Landing Page Startup",
    description: "Landing page yang responsif dan dioptimalkan untuk SEO untuk perusahaan teknologi.",
    image: "/3.jpg",
    tags: ["HTML5", "CSS3", "JavaScript"],
    link: "#"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6 md:px-12">
        <h2 className="text-4xl font-bold text-center mb-12">Proyek Saya</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectData.map((project, index) => (
            <div key={index} className="bg-gray-700 rounded-lg overflow-hidden shadow-xl transform hover:-translate-y-2 transition duration-300">
              <Image src={project.image} alt={project.title} width={500} height={300} className="w-full object-cover"/>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-300 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="bg-blue-600 text-xs font-semibold px-2.5 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                  Lihat Proyek &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;