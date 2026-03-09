import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// This data would ideally come from a shared source or context
const servicesData = [
  { id: 'laporan', title: 'Laporan & Makalah', price: 7000, priceUnit: 'halaman', expressCost: 35000 },
  { id: 'ppt', title: 'PowerPoint Premium', price: 15000, priceUnit: 'slide', expressCost: 35000 },
  { id: 'ringkasan', title: 'Ringkasan & Resume', price: 15000, priceUnit: 'halaman', expressCost: 35000 },
  { id: 'jurnal', title: 'Jurnal & Artikel Ilmiah', price: 25000, priceUnit: 'halaman', expressCost: 50000 },
  { id: 'programming', title: 'Programming & Coding', price: 350000, priceUnit: 'project', expressCost: 100000 },
  { id: 'analisis', title: 'Analisis Data & Statistik', price: 150000, priceUnit: 'project', expressCost: 75000 },
];

const discountCodes = {
  'HEMAT10': 0.10, // 10% discount
  'DISKON20': 0.20, // 20% discount
};

const CalculatorIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m-3 10v-5m-5 5h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const CloseIcon = (props) => (
    <svg {...props} stroke="currentColor" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
);

const CalculatorModal = ({ onClose }) => {
    const [selectedServiceId, setSelectedServiceId] = useState(servicesData[0].id);
    const [units, setUnits] = useState(1);
    const [isExpress, setIsExpress] = useState(false);
    const [discountCode, setDiscountCode] = useState('');
    const [receipt, setReceipt] = useState(null);

    const selectedService = useMemo(() => servicesData.find(s => s.id === selectedServiceId), [selectedServiceId]);

    const handleCalculate = (e) => {
        e.preventDefault();
        const unitCount = Math.max(1, Number(units));
        const basePrice = unitCount * selectedService.price;
        const expressCharge = isExpress ? selectedService.expressCost : 0;
        const subtotal = basePrice + expressCharge;
        
        const discountRate = discountCodes[discountCode.toUpperCase()] || 0;
        const discountAmount = subtotal * discountRate;
        const total = subtotal - discountAmount;

        setReceipt({
            service: selectedService.title,
            unitCount,
            pricePerUnit: selectedService.price,
            priceUnit: selectedService.priceUnit,
            basePrice,
            isExpress,
            expressCharge,
            subtotal,
            discountCode: discountCode.toUpperCase(),
            discountApplied: discountAmount > 0,
            discountAmount,
            total,
        });
    };

    const modalVariants = {
        hidden: { opacity: 0, scale: 0.9 },
        visible: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.9 }
    };
    
    return (
        <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
        >
            <motion.div
                className="bg-light dark:bg-dark dim:bg-dim w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden"
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-6 flex justify-between items-center border-b border-gray-200 dark:border-gray-700">
                    <h2 className="text-2xl font-bold">Kalkulator Harga</h2>
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </div>

                <div className="p-6 grid md:grid-cols-2 gap-6">
                    {/* Form Section */}
                    <form onSubmit={handleCalculate} className="space-y-4">
                        <div>
                            <label className="font-semibold">Layanan</label>
                            <select value={selectedServiceId} onChange={e => setSelectedServiceId(e.target.value)} className="mt-1 w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-600">
                                {servicesData.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="font-semibold">Jumlah {selectedService.priceUnit}</label>
                            <input type="number" min="1" value={units} onChange={e => setUnits(e.target.value)} className="mt-1 w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-600" />
                        </div>
                        <div>
                            <label className="font-semibold">Kode Diskon</label>
                            <input type="text" value={discountCode} onChange={e => setDiscountCode(e.target.value)} placeholder="e.g., HEMAT10" className="mt-1 w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-600" />
                        </div>
                        <div className="flex items-center">
                            <input type="checkbox" id="express" checked={isExpress} onChange={e => setIsExpress(e.target.checked)} className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded" />
                            <label htmlFor="express" className="ml-2">Butuh Cepat? (+Rp {selectedService.expressCost.toLocaleString('id-ID')})</label>
                        </div>
                        <button type="submit" className="w-full btn btn-primary">Jumlahkan</button>
                    </form>

                    {/* Receipt Section */}
                    <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                        <h3 className="font-bold text-lg mb-4 border-b pb-2">Rincian Biaya</h3>
                        {receipt ? (
                            <div className="space-y-2 text-sm">
                                <p><strong>Layanan:</strong> {receipt.service}</p>
                                <p><strong>Detail:</strong> {receipt.unitCount} {receipt.priceUnit} x Rp {receipt.pricePerUnit.toLocaleString('id-ID')}</p>
                                <p className="pl-4">Harga Dasar: Rp {receipt.basePrice.toLocaleString('id-ID')}</p>
                                {receipt.isExpress && <p className="pl-4 text-yellow-600">Order Cepat: +Rp {receipt.expressCharge.toLocaleString('id-ID')}</p>}
                                <hr className="my-2 border-gray-300 dark:border-gray-600" />
                                <p><strong>Subtotal:</strong> Rp {receipt.subtotal.toLocaleString('id-ID')}</p>
                                {receipt.discountApplied && <p className="text-green-500"><strong>Diskon ({receipt.discountCode}):</strong> -Rp {receipt.discountAmount.toLocaleString('id-ID')}</p>}
                                <hr className="my-2 border-gray-300 dark:border-gray-600" />
                                <p className="text-xl font-bold">Total: Rp {receipt.total.toLocaleString('id-ID')}</p>
                                <button className="w-full btn btn-secondary mt-4" onClick={() => window.open('http://wa.me/6282125283598', '_blank')}>Order via WhatsApp</button>
                            </div>
                        ) : (
                            <p className="text-center text-gray-500">Rincian akan muncul di sini setelah dihitung.</p>
                        )}
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

const Calculator = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <div className="fixed bottom-6 right-6 z-40">
                <motion.button
                    onClick={() => setIsOpen(true)}
                    className="p-4 bg-primary text-white rounded-full shadow-lg"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Open Price Calculator"
                >
                    <CalculatorIcon className="w-8 h-8" />
                </motion.button>
            </div>
            
            <AnimatePresence>
                {isOpen && <CalculatorModal onClose={() => setIsOpen(false)} />}
            </AnimatePresence>
        </>
    );
};

export default Calculator;
