import React from 'react';
import { motion } from 'framer-motion';
import ServiceCard from '../ui/ServiceCard'; // To be created next

const servicesData = [
  {
    icon: '📑',
    title: 'Laporan & Makalah',
    price: 7000,
    priceUnit: 'halaman',
    expressCost: 35000,
    features: ['Format sesuai panduan', 'Referensi update', 'Revisi gratis'],
  },
  {
    icon: '📊',
    title: 'PowerPoint Premium',
    price: 15000,
    priceUnit: 'slide',
    expressCost: 35000,
    features: ['Desain premium', 'Animasi smooth', 'Template eksklusif'],
  },
  {
    icon: '✍️',
    title: 'Ringkasan & Resume',
    price: 15000,
    priceUnit: 'halaman',
    expressCost: 35000,
    features: ['Poin penting', 'Analisis mendalam', 'Siap presentasi'],
  },
  {
    icon: '📖',
    title: 'Jurnal & Artikel Ilmiah',
    price: 25000,
    priceUnit: 'halaman',
    expressCost: 50000,
    features: ['Standar publikasi', 'Referensi internasional', 'Plagiarism check'],
  },
  {
    icon: '💻',
    title: 'Programming & Coding',
    price: 350000,
    priceUnit: 'project',
    expressCost: 100000,
    features: ['Code clean', 'Dokumentasi lengkap', 'Support teknis'],
  },
  {
    icon: '📈',
    title: 'Analisis Data & Statistik',
    price: 150000,
    priceUnit: 'project',
    expressCost: 75000,
    features: ['Analisis lengkap', 'Visualisasi data', 'Interpretasi hasil'],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const Services = () => {
  return (
    <section id="services" className="py-20 bg-light dark:bg-dark dim:bg-dim">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-dark dark:text-light dim:text-light sm:text-4xl">
            Layanan Kami
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Pilih layanan yang paling sesuai dengan kebutuhanmu.
          </p>
        </div>
        <motion.div 
          className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {servicesData.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
