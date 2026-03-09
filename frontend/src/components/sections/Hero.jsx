import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 bg-dark z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-secondary/30"></div>
        {/* Placeholder for a more complex background like particles or shapes */}
      </div>

      <div className="relative z-10 px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight"
        >
          Tugas Numpuk? <span className="block text-secondary">JokiinAja!</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-300"
        >
          Kami siap membantu semua tugas sekolah dan kuliahmu. Cepat, profesional, dan terpercaya.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="#services" className="btn btn-primary text-lg">
            Lihat Layanan
          </a>
          <a href="#calculator" className="btn btn-secondary text-lg">
            Hitung Harga
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
