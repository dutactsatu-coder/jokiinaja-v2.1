import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme';

const SunIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-1.414 1.414M7.757 16.243l-1.414 1.414M12 18a6 6 0 100-12 6 6 0 000 12z" />
  </svg>
);

const MoonIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
);

const SparklesIcon = (props) => (
    <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4m14 0h-4m-2 2v-4m-2 4h4m0 14v-4m-2 2h-4m-2-2v4m-2-4h-4m-2-2v-4m2 2h4m6-12l-2 2m-10-2l2 2m10 10l-2-2m-10 2l2-2" />
    </svg>
)

const ThemeSwitcher = () => {
  const { theme, setTheme } = useTheme();

  const themes = ['light', 'dim', 'dark'];
  
  const iconMap = {
    light: SunIcon,
    dim: SparklesIcon,
    dark: MoonIcon,
  };

  return (
    <div className="flex items-center space-x-2 p-1 bg-gray-700/50 rounded-full">
      {themes.map((t) => {
        const Icon = iconMap[t];
        return (
          <button
            key={t}
            onClick={() => setTheme(t)}
            className="relative p-2 rounded-full text-gray-400 hover:text-white focus:outline-none"
            aria-label={`Switch to ${t} mode`}
          >
            {theme === t && (
              <motion.div
                layoutId="activeTheme"
                className="absolute inset-0 bg-primary rounded-full"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
            <Icon className="relative z-10 h-5 w-5"/>
          </button>
        );
      })}
    </div>
  );
};

export default ThemeSwitcher;
