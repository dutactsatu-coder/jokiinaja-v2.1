import React from 'react';
import { motion } from 'framer-motion';

const RocketIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2.25c.52 0 1.02.11 1.48.31l.01.01c.7.31 1.25.97 1.25 1.74v.92c0 .26.11.51.29.69l.05.05c.42.42.66 1 .66 1.59v.21c0 .6-.24 1.15-.66 1.59l-.05.05c-.18.18-.29.43-.29.69v.92c0 .77-.55 1.43-1.25 1.74l-.01.01A2.25 2.25 0 0112 13.5a2.25 2.25 0 01-1.48-.31l-.01-.01c-.7-.31-1.25-.97-1.25-1.74v-.92c0-.26-.11-.51-.29-.69l-.05-.05c-.42-.42-.66-1-.66-1.59v-.21c0-.6.24-1.15.66-1.59l-.05-.05c.18-.18.29-.43.29-.69v-.92c0-.77.55-1.43 1.25-1.74l.01-.01c.46-.2.96-.31 1.48-.31zM4.5 15.75c.39 0 .76.16 1.03.43l.03.03c.35.35.53.82.53 1.31v.22c0 .35-.14.67-.38.92l-.03.03c-.4.4-.96.64-1.55.64h-.21c-.59 0-1.15-.24-1.55-.64l-.03-.03a1.27 1.27 0 01-.38-.92v-.22c0-.49.18-.96.53-1.31l.03-.03c.27-.27.64-.43 1.03-.43h.21zM19.5 15.75c.39 0 .76.16 1.03.43l.03.03c.35.35.53.82.53 1.31v.22c0 .35-.14.67-.38.92l-.03.03c-.4.4-.96.64-1.55.64h-.21c-.59 0-1.15-.24-1.55-.64l-.03-.03a1.27 1.27 0 01-.38-.92v-.22c0-.49.18-.96.53-1.31l.03-.03c.27-.27.64-.43 1.03-.43h.21z" />
    <path d="M12 15.75a2.25 2.25 0 01-1.48-3.95l-.01-.01c-.35-.35-.82-.53-1.31-.53h-.22c-.35 0-.67.14-.92.38l-.03.03c-.4.4-.64.96-.64 1.55v.21c0 .59.24 1.15.64 1.55l.03.03c.25.24.57.38.92.38h.22c.49 0 .96-.18 1.31-.53l.01-.01c1.24-1.24 3.24-1.24 4.48 0l.01.01c.35.35.82.53 1.31.53h.22c.35 0 .67-.14.92-.38l.03-.03c.4-.4.64-.96.64-1.55v-.21c0-.59-.24-1.15-.64-1.55l-.03-.03a1.27 1.27 0 00-.92-.38h-.22c-.49 0-.96.18-1.31-.53l-.01-.01A2.25 2.25 0 0112 15.75z" clipRule="evenodd" />
  </svg>
);


const LoadingScreen = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-dark text-light">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: -50, opacity: [0, 1, 1, 0] }}
        transition={{ 
          duration: 2.5, 
          ease: "easeInOut",
          times: [0, 0.2, 0.8, 1] 
        }}
      >
        <RocketIcon className="w-24 h-24 text-primary" />
      </motion.div>
      <motion.h1 
        className="mt-8 text-3xl font-bold tracking-wider"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        JokiinAja
      </motion.h1>
      <motion.p 
        className="text-lg text-secondary"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        by Aqfi
      </motion.p>
    </div>
  );
};

export default LoadingScreen;
