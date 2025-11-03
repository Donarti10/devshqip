import React from 'react';
import { motion } from 'framer-motion';
import img1 from "../assets/project1.jpg";
import img2 from "../assets/project2.jpg";
import img3 from "../assets/project3.jpg";

const projects = [
  { title: 'Power FN', link: 'https://www.power-fn.com/', screenshot: img1 },
  { title: 'Gartenwelt', link: 'https://gardenwelt.netlify.app/', screenshot: img2 },
  { title: 'NeubauVio', link: 'https://neubauvio.netlify.app/', screenshot: img3 },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold mb-12 text-center text-gray-800">
          Projektet Tona
        </h2>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="bg-gray-100 rounded-2xl overflow-hidden shadow-lg"
            >
              <div className="relative group">
                <img
                  src={p.screenshot}
                  alt={p.title}
                  className="w-full h-52 object-cover transition-transform duration-500 group-hover:brightness-90"
                />
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-60"
                />
              </div>
              <div className="flex items-center justify-between p-6">
                <h3 className="text-2xl font-semibold text-gray-900">
                  {p.title}
                </h3>
                <button
                  onClick={() => window.open(p.link, '_blank')}
                  className="px-6 py-2 rounded-full bg-black text-white font-medium shadow-md hover:bg-gray-800 transition"
                >
                  Shiko Live
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
