import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-900/50 dim:bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-extrabold text-dark dark:text-light dim:text-light sm:text-4xl">
            Tentang <span className="text-secondary">JokiinAja</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            JokiinAja by Aqfi lahir dari semangat untuk membantu para pelajar dan mahasiswa menyelesaikan tugas-tugas akademis mereka dengan lebih efisien. Kami percaya bahwa setiap orang berhak mendapatkan bantuan berkualitas untuk mencapai potensi maksimal mereka.
          </p>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Tim kami terdiri dari para ahli di berbagai bidang yang siap memberikan hasil terbaik dengan pengerjaan yang cepat, profesional, dan orisinal. Kami bukan hanya sekadar penyedia jasa, tetapi partner terpercaya untuk kesuksesan akademis Anda.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center"
        >
          {/* Placeholder for an image or illustration */}
          <div className="w-80 h-80 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
            <span className="text-5xl font-bold text-white">JA</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
