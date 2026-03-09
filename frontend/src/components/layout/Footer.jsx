import React from 'react';

const SocialIcon = ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-secondary transition-colors duration-300">
        {children}
    </a>
);

const InstagramIcon = (props) => (
    <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);

const WhatsAppIcon = (props) => (
    <svg {...props} fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.652 4.395 1.877 6.281l-1.141 4.155 4.27-1.12z" />
    </svg>
);


const Footer = () => {
  const year = new Date().getFullYear();

  const footerNav = [
    { name: 'Layanan', href: '#services' },
    { name: 'Tentang Kami', href: '#about' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <footer id="contact" className="bg-dark text-gray-300">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-xl font-bold text-white">JokiinAja</h3>
            <p className="mt-2 text-sm text-gray-400">Solusi tugasmu, cepat dan tepat.</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase text-gray-400">Navigasi</h3>
            <ul className="mt-4 space-y-2">
              {footerNav.map(item => (
                <li key={item.name}>
                  <a href={item.href} className="text-base text-gray-300 hover:text-white">{item.name}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase text-gray-400">Sosial Media</h3>
            <div className="flex mt-4 space-x-6">
                <SocialIcon href="http://wa.me/6282125283598">
                    <WhatsAppIcon />
                </SocialIcon>
                <SocialIcon href="https://www.instagram.com/jokiinaja_byaqfiy?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==">
                    <InstagramIcon />
                </SocialIcon>
            </div>
          </div>
          <div className="col-span-2 md:col-span-4 mt-8 pt-8 border-t border-gray-700 text-center">
             <p className="text-base text-gray-400">&copy; {year} JokiinAja by Aqfi. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
