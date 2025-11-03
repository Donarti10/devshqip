import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Elisa Berisha',
    role: 'CEO, Studio Kreative',
    text: 'Bashkëpunimi me DevShqip ndryshoi plotësisht prezencën tonë online – tërheqëm +50% më shumë klientë në 3 muaj!',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&h=120',
  },
  {
    name: 'Arben Hoxha',
    role: 'Pronari, Restorant “Shija Shqiptare”',
    text: 'QR-menuja që krijuan ishte perfekte: e thjeshtë, e bukur dhe na hoqi bezdinë e printimeve çdo sezon.',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&h=120',
  },
  {
    name: 'Liri Kola',
    role: 'Menaxhere Marketingu, TechLab',
    text: 'Webfaqja e re me SEO nga DevShqip na dërgoi në vendin e parë në Google për fjalët kyçe kryesore!',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&h=120',
  },
];

const Testimonials = () => (
  <section id="testimonials" className="py-16 bg-gray-50">
    <div className="max-w-7xl mx-auto px-6 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">
        Çfarë Thonë Klientët Tanë
      </h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-center"
          >
            <img
              src={t.avatar}
              alt={t.name}
              className="w-24 h-24 rounded-full mb-4 object-cover"
            />
            <p className="text-gray-700 italic flex-grow mb-4">“{t.text}”</p>
            <h3 className="text-lg font-semibold text-gray-900">
              {t.name}
            </h3>
            <span className="text-sm text-gray-500">{t.role}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
