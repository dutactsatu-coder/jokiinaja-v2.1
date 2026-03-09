import React from 'react';
import { motion } from 'framer-motion';

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  },
};

const ServiceCard = ({ service }) => {
  const { icon, title, price, priceUnit, features } = service;

  return (
    <motion.div 
      variants={cardVariants}
      className="relative p-1 overflow-hidden rounded-2xl"
    >
      <div className="absolute inset-0 rounded-2xl animate-border-light" style={{ animationDuration: '4s' }}></div>
      <div className="relative z-10 flex flex-col h-full bg-light dark:bg-dark dim:bg-dim p-6 rounded-xl shadow-lg transition-transform duration-300 hover:-translate-y-2">
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="text-xl font-bold text-dark dark:text-light dim:text-light mb-2">{title}</h3>
        <p className="text-2xl font-bold text-primary mb-4">
          Rp {price.toLocaleString('id-ID')}<span className="text-sm font-normal text-gray-500">/{priceUnit}</span>
        </p>
        <ul className="space-y-2 text-gray-600 dark:text-gray-400">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center">
              <svg className="w-4 h-4 mr-2 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
              {feature}
            </li>
          ))}
        </ul>
        <div className="flex-grow" />
        <button className="mt-6 w-full btn btn-primary">
          Pesan Sekarang
        </button>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
