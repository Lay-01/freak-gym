import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import EnrollModal from './components/EnrollModal';
import Toast from './components/Toast';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [isEnrollOpen, setIsEnrollOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-white font-sans selection:bg-brand selection:text-black">
      {/* Top Header */}
      <Header
        activePage={activePage}
        setActivePage={(page) => {
          setActivePage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        setIsEnrollOpen={setIsEnrollOpen}
      />

      {/* Main Content */}
      <div className="flex-1">
        <HomePage setIsEnrollOpen={setIsEnrollOpen} />
      </div>

      {/* Footer */}
      <Footer
        setActivePage={(page) => {
          setActivePage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        showToast={showToast}
      />

      {/* Enroll Modal */}
      <EnrollModal
        isOpen={isEnrollOpen}
        onClose={() => setIsEnrollOpen(false)}
        showToast={showToast}
      />

      {/* Toast Notification */}
      <Toast message={toastMessage} />
    </div>
  );
}
