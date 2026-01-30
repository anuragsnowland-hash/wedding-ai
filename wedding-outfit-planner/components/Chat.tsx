import React, { useState, useRef, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { Paperclip, Send } from 'lucide-react';

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
};

const Chat: React.FC = () => {
  const { messages, users, currentUser, sendMessage } = useAppContext();
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!newMessage.trim() || !currentUser) return;
    await sendMessage({ senderId: currentUser.id, text: newMessage });
    setNewMessage('');
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0] && currentUser) {
        const file = e.target.files[0];
        const base64Url = await fileToBase64(file);
        await sendMessage({ senderId: currentUser.id, image: base64Url });
        e.target.value = ''; // Reset file input
    }
  };


  return (
    <div id="chat-widget" className="fixed bottom-0 right-4 md:right-8 w-full max-w-sm h-3/4 md:h-[600px] bg-white rounded-t-2xl shadow-2xl transform translate-y-full transition-transform duration-500 z-30 flex flex-col">
        <div className="p-4 bg-rose-500 text-white rounded-t-2xl flex justify-between items-center">
            <h3 className="text-xl font-bold">Group Chat</h3>
            <button onClick={() => document.getElementById('chat-widget')?.classList.toggle('translate-y-full')} className="text-2xl">&times;</button>
        </div>
        <div className="flex-1 p-4 overflow-y-auto bg-rose-50">
            {messages.map(msg => {
                const sender = users.find(u => u.id === msg.senderId);
                const isMe = msg.senderId === currentUser?.id;
                return (
                    <div key={msg.id} className={`flex items-end gap-2 mb-4 ${isMe ? 'justify-end' : 'justify-start'}`}>
                       {!isMe && sender && <img src={sender.profilePic} className="w-8 h-8 rounded-full"/>}
                        <div className={`max-w-xs p-3 rounded-2xl ${isMe ? 'bg-rose-400 text-white rounded-br-none' : 'bg-white text-gray-800 rounded-bl-none'}`}>
                            {!isMe && <p className="text-xs font-bold text-rose-500 mb-1">{sender?.name}</p>}
                            {msg.text && <p>{msg.text}</p>}
                            {msg.image && <img src={msg.image} className="rounded-lg mt-1 max-w-full h-auto" />}
                        </div>
                    </div>
                );
            })}
             <div ref={messagesEndRef} />
        </div>
        <div className="p-4 border-t bg-white">
            <div className="flex items-center gap-2">
                <input type="file" id="chat-file-upload" className="hidden" accept="image/*" onChange={handleImageUpload}/>
                <label htmlFor="chat-file-upload" className="p-3 text-gray-500 hover:bg-gray-100 rounded-full cursor-pointer">
                    <Paperclip size={22}/>
                </label>
                <input type="text" value={newMessage} onChange={e => setNewMessage(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleSend()} placeholder="Type a message..." className="flex-1 px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-rose-300"/>
                <button onClick={handleSend} className="bg-rose-500 text-white rounded-full p-3 hover:bg-rose-600 transition">
                    <Send size={20}/>
                </button>
            </div>
        </div>
    </div>
  );
};

export default Chat;