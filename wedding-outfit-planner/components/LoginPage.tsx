import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { User } from '../types';

const LoginPage: React.FC = () => {
  const { state, dispatch, users, login } = useAppContext();
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) return;
    
    const success = await login(selectedUser.id, password);
    if (success) {
      setError('');
    } else {
      setError('Incorrect password. Please try again.');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <h1 className="text-5xl font-bold text-rose-800 mb-4">Welcome!</h1>
      <p className="text-gray-600 mb-8">Select your profile to log in</p>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6 mb-8">
        {users.map(user => (
          <div key={user.id} onClick={() => { setSelectedUser(user); setPassword(''); setError(''); }} className={`flex flex-col items-center cursor-pointer p-3 rounded-2xl transition-all duration-300 ${selectedUser?.id === user.id ? 'bg-rose-200 ring-2 ring-rose-500 scale-110' : 'hover:bg-rose-100'}`}>
            <img src={user.profilePic} alt={user.name} className="w-24 h-24 rounded-full border-4 border-white shadow-lg" />
            <span className="mt-3 font-semibold text-gray-700">{user.name}</span>
          </div>
        ))}
      </div>

      {selectedUser && (
        <div className="w-full max-w-sm p-8 bg-white/50 backdrop-blur-sm rounded-2xl shadow-xl animate-fadeIn">
          <button onClick={() => setSelectedUser(null)} className="float-right text-gray-500 hover:text-gray-800">&times;</button>
          <h2 className="text-2xl font-bold text-center text-rose-800 mb-6">Log in as {selectedUser.name}</h2>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter Password"
              className="w-full px-4 py-3 border border-rose-200 rounded-lg focus:ring-2 focus:ring-rose-400 focus:outline-none transition bg-white text-gray-900"
              autoFocus
            />
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
            <button type="submit" className="w-full mt-6 bg-rose-500 text-white font-bold py-3 rounded-lg hover:bg-rose-600 transition-transform transform hover:scale-105">
              Enter
            </button>
          </form>
        </div>
      )}
       <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.5s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default LoginPage;