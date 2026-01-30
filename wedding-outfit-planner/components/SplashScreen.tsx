
import React from 'react';

const SplashScreen: React.FC = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-rose-500 via-red-500 to-orange-500 text-white">
      <div className="text-center animate-fadeIn p-8">
        <div className="mb-6 animate-pulse">
          <svg width="100" height="100" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto text-yellow-300">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h1 className="text-5xl font-bold font-playfair-display animate-slideUp">Anu Weds...</h1>
        <p className="mt-4 text-xl font-light animate-slideUp delay-500">The Wedding Planner</p>
      </div>
       <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-fadeIn { animation: fadeIn 2s ease-in-out forwards; }
        .animate-slideUp { animation: slideUp 1.5s ease-out forwards; }
        .delay-500 { animation-delay: 0.5s; }
      `}</style>
    </div>
  );
};

export default SplashScreen;
