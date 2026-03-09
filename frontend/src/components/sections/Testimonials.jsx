 import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const placeholderTestimonials = [
  {
    name: 'Siti Aisyah',
    role: 'Mahasiswa, Universitas Gadjah Mada',
    text: 'Makalah saya selesai dengan cepat dan hasilnya luar biasa! Formatnya rapi dan referensinya sangat update. Terima kasih JokiinAja!',
    rating: 5,
  },
  {
    name: 'Budi Santoso',
    role: 'Siswa, SMA Negeri 3 Bandung',
    text: 'Presentasi PowerPoint saya jadi yang terbaik di kelas. Desainnya premium dan animasinya keren banget. Recommended!',
    rating: 5,
  },
  {
    name: 'Rina Wijaya',
    role: 'Karyawan Swasta',
    text: 'Butuh resume cepat untuk melamar kerja, dan JokiinAja benar-benar penyelamat. Dalam sehari resume saya jadi jauh lebih profesional.',
    rating: 5,
  },
];

const StarIcon = ({ filled }) => (
    <svg className={`w-5 h-5 ${filled ? 'text-secondary' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
        <path d="M10 15l-5.09 2.68 1-5.65L.91 7.32l5.66-.82L10 1.5l2.43 4.99 5.66.82-4 3.71 1 5.65L10 15z" />
    </svg>
);

const TestimonialCard = ({ testimonial }) => (
    <div className="card h-full flex flex-col">
        <div className="flex items-center mb-4">
            {[...Array(5)].map((_, i) => <StarIcon key={i} filled={i < testimonial.rating} />)}
        </div>
        <p className="text-gray-600 dark:text-gray-400 mb-4 flex-grow">"{testimonial.text}"</p>
        <div>
            <p className="font-bold text-dark dark:text-light">{testimonial.name}</p>
            <p className="text-sm text-gray-500">{testimonial.role}</p>
        </div>
    </div>
);


const Testimonials = () => {
    const [testimonials, setTestimonials] = useState(placeholderTestimonials);
    
    // In the future, this would fetch from the backend
    // useEffect(() => {
    //   api.get('/testimonials').then(response => setTestimonials(response.data));
    // }, []);

    return (
        <section id="testimonials" className="py-20 bg-gray-50 dark:bg-dark dim:bg-dim">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-dark dark:text-light dim:text-light sm:text-4xl">
                        Apa Kata Mereka?
                    </h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                        Testimoni asli dari para pelanggan setia kami.
                    </p>
                </div>
                <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <TestimonialCard testimonial={testimonial} />
                        </motion.div>
                    ))}
                </div>
                <div className="mt-12 text-center">
                    {/* This button would open a modal form */}
                    <button className="btn btn-secondary">
                        + Tambahkan Testimoni Anda
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
