// components/Skills.tsx
import React from 'react';

const skills = [
  'JavaScript (ES6+)', 'TypeScript', 'React', 'Next.js', 'Node.js', 
  'Express', 'Tailwind CSS', 'HTML5 & CSS3', 'Git & GitHub', 'REST API'
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6 md:px-12">
        <h2 className="text-4xl font-bold text-center mb-12">Keahlian Saya</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill, index) => (
            <div key={index} className="bg-gray-700 text-white py-2 px-5 rounded-lg text-lg font-medium">
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;