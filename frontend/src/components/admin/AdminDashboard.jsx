import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { useAuth } from '../../contexts/AuthContext';

const AdminDashboard = ({ setCurrentView }) => {
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState('services');

  const handleLogout = () => {
    logout();
    setCurrentView('home');
  };

  return (
    <section className="min-h-screen bg-gray-50 dark:bg-gray-800 py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto"
        >
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-4xl font-bold">Admin Dashboard</h2>
            <Button onClick={handleLogout} variant="secondary">
              Logout
            </Button>
          </div>

          <div className="card">
            <div className="flex border-b mb-6">
              {['services', 'testimonials', 'settings'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 font-medium ${
                    activeTab === tab
                      ? 'border-b-2 border-primary text-primary'
                      : 'text-gray-600 dark:text-gray-400'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {activeTab === 'services' && (
              <div>
                <h3 className="text-2xl font-bold mb-4">Edit Layanan</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Fitur edit layanan akan diimplementasikan di sini.
                  Anda dapat menambah, mengedit, atau menghapus layanan.
                </p>
              </div>
            )}

            {activeTab === 'testimonials' && (
              <div>
                <h3 className="text-2xl font-bold mb-4">Kelola Testimoni</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Kelola testimoni pelanggan di sini.
                  Approve, edit, atau hapus testimoni.
                </p>
              </div>
            )}

            {activeTab === 'settings' && (
              <div>
                <h3 className="text-2xl font-bold mb-4">Pengaturan Website</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Edit pengaturan umum website seperti judul, deskripsi, kontak, dll.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AdminDashboard;