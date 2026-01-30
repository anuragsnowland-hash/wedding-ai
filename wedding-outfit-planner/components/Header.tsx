import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import AdminPanel from './AdminPanel';
import { MessageSquare, Phone, UserCog, LogOut } from 'lucide-react';

const Header: React.FC = () => {
  const { currentUser, logout } = useAppContext();
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);

  if (!currentUser) return null;

  const toggleChat = () => {
    const chatElement = document.getElementById('chat-widget');
    chatElement?.classList.toggle('translate-y-full');
  };

  const toggleCall = () => {
    const callElement = document.getElementById('group-call-widget');
    callElement?.classList.toggle('hidden');
  }

  return (
    <>
      <header className="bg-white/60 backdrop-blur-lg shadow-md sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center">
              <img
                src={currentUser.profilePic}
                alt={currentUser.name}
                className="h-12 w-12 rounded-full border-2 border-rose-300"
              />
              <div className="ml-4">
                <div className="text-lg font-semibold text-gray-800">Welcome, {currentUser.name}!</div>
                <div className="text-sm text-gray-500">Let's plan the perfect wedding!</div>
              </div>
            </div>
            <div className="flex items-center space-x-2 md:space-x-4">
              <button onClick={toggleChat} className="p-2 rounded-full text-gray-600 hover:bg-rose-100 hover:text-rose-600 transition">
                <MessageSquare size={24} />
              </button>
              <button onClick={toggleCall} className="p-2 rounded-full text-gray-600 hover:bg-rose-100 hover:text-rose-600 transition">
                <Phone size={24} />
              </button>
              {currentUser.isAdmin && (
                <button onClick={() => setIsAdminPanelOpen(true)} className="p-2 rounded-full text-gray-600 hover:bg-rose-100 hover:text-rose-600 transition">
                  <UserCog size={24} />
                </button>
              )}
              <button onClick={logout} className="p-2 rounded-full text-gray-600 hover:bg-rose-100 hover:text-rose-600 transition">
                <LogOut size={24} />
              </button>
            </div>
          </div>
        </div>
      </header>
      {isAdminPanelOpen && <AdminPanel onClose={() => setIsAdminPanelOpen(false)} />}
    </>
  );
};

export default Header;