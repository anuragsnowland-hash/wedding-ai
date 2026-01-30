
import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { PhoneOff, Mic, MicOff } from 'lucide-react';
import { User } from '../types';

const GroupCallUI: React.FC = () => {
    const { state } = useAppContext();
    const [inCall, setInCall] = useState<User[]>([]);
    const [isMuted, setIsMuted] = useState(false);

    useEffect(() => {
        // Simulate users joining the call
        if (state.currentUser && inCall.length === 0) {
            setInCall([state.currentUser]); // Current user joins first
            const otherUsers = state.users.filter(u => u.id !== state.currentUser?.id);
            const timer1 = setTimeout(() => setInCall(prev => [...prev, otherUsers[0]]), 2000);
            const timer2 = setTimeout(() => setInCall(prev => [...prev, otherUsers[1]]), 4500);
            return () => {
                clearTimeout(timer1);
                clearTimeout(timer2);
            };
        }
    }, [state.currentUser, state.users]);

    const handleLeaveCall = () => {
      document.getElementById('group-call-widget')?.classList.add('hidden');
    }

    if (!state.currentUser) return null;

    return (
        <div id="group-call-widget" className="fixed inset-0 bg-gray-900/90 backdrop-blur-sm z-40 flex-col items-center justify-center p-4 hidden">
            <div className="w-full max-w-4xl text-center">
                <h2 className="text-3xl font-bold text-white mb-8">Group Call</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {inCall.map(user => (
                        <div key={user.id} className="flex flex-col items-center animate-fadeIn">
                            <div className="relative">
                                <img src={user.profilePic} alt={user.name} className="w-32 h-32 rounded-full border-4 border-green-400 shadow-lg"/>
                                <div className="absolute bottom-0 right-0 bg-green-500 rounded-full p-2 animate-pulse">
                                    <Mic size={18} className="text-white"/>
                                </div>
                            </div>
                            <p className="mt-3 text-white font-semibold">{user.name}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className="absolute bottom-10 flex items-center gap-4">
                <button onClick={() => setIsMuted(!isMuted)} className={`p-4 rounded-full transition ${isMuted ? 'bg-white text-gray-800' : 'bg-gray-600/50 text-white'}`}>
                    {isMuted ? <MicOff size={28}/> : <Mic size={28}/>}
                </button>
                 <button onClick={handleLeaveCall} className="bg-red-500 text-white p-4 rounded-full hover:bg-red-600 transition transform hover:scale-110">
                    <PhoneOff size={28}/>
                </button>
            </div>
             <style>{`
                @keyframes fadeIn {
                from { opacity: 0; transform: scale(0.9); }
                to { opacity: 1; transform: scale(1); }
                }
                .animate-fadeIn { animation: fadeIn 0.5s ease-out forwards; }
            `}</style>
        </div>
    );
};

export default GroupCallUI;
