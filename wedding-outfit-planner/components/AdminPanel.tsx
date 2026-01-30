import React, { useState, useRef } from 'react';
import { useAppContext } from '../context/AppContext';
import { User } from '../types';
import { Trash2, Edit, Save, Plus, X } from 'lucide-react';

interface AdminPanelProps {
  onClose: () => void;
}

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
};


const AdminPanel: React.FC<AdminPanelProps> = ({ onClose }) => {
  const { users, addUser, removeUser, updateUserProfile, resetUserPassword } = useAppContext();

  const [newUserName, setNewUserName] = useState('');
  const [newUserId, setNewUserId] = useState('');
  const [editingPasswordUserId, setEditingPasswordUserId] = useState<string | null>(null);
  const [newUserPassword, setNewUserPassword] = useState('');
  
  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newUserName && newUserId) {
        await addUser({
            id: newUserId.toLowerCase().trim(),
            name: newUserName,
            profilePic: `https://picsum.photos/seed/${newUserId}/200`,
        });
        setNewUserName('');
        setNewUserId('');
    }
  };

  const handleProfilePicChange = async (e: React.ChangeEvent<HTMLInputElement>, userId: string) => {
    if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        const base64Url = await fileToBase64(file);
        await updateUserProfile(userId, base64Url);
    }
  };

  const handleSavePassword = async (userId: string) => {
    if (newUserPassword.trim()) {
      await resetUserPassword(userId, newUserPassword);
      alert(`Password for ${userId} has been updated.`);
      setEditingPasswordUserId(null);
    } else {
      alert("Password cannot be empty.");
    }
  };


  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        <div className="p-6 border-b flex justify-between items-center">
            <h2 className="text-2xl font-bold text-rose-800">Admin Panel</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-3xl">&times;</button>
        </div>
        <div className="p-6 overflow-y-auto">
            <div className="mb-6">
                <h3 className="text-xl font-semibold mb-3">Add New User</h3>
                <form onSubmit={handleAddUser} className="flex flex-col sm:flex-row gap-2">
                    <input type="text" value={newUserName} onChange={e => setNewUserName(e.target.value)} placeholder="User's Name" className="flex-grow px-3 py-2 border rounded-md" required />
                    <input type="text" value={newUserId} onChange={e => setNewUserId(e.target.value)} placeholder="User ID (e.g., 'chachu')" className="flex-grow px-3 py-2 border rounded-md" required />
                    <button type="submit" className="bg-rose-500 text-white px-4 py-2 rounded-md hover:bg-rose-600 flex items-center justify-center"><Plus size={18} className="mr-1"/> Add</button>
                </form>
            </div>
            <div>
                <h3 className="text-xl font-semibold mb-3">Manage Users</h3>
                <div className="space-y-3">
                    {users.map(user => (
                        <div key={user.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-4">
                                <img src={user.profilePic} alt={user.name} className="w-12 h-12 rounded-full"/>
                                <div>
                                    <p className="font-bold">{user.name}</p>
                                    <p className="text-sm text-gray-500">ID: {user.id}</p>
                                </div>
                            </div>
                            {!user.isAdmin && (
                                <div className="flex items-center gap-2">
                                    <input
                                        type="file"
                                        id={`profile-upload-${user.id}`}
                                        onChange={(e) => handleProfilePicChange(e, user.id)}
                                        className="hidden"
                                        accept="image/*"
                                    />
                                    
                                    {editingPasswordUserId === user.id ? (
                                        <div className="flex items-center gap-1">
                                            <input
                                                type="text"
                                                placeholder="New Password"
                                                value={newUserPassword}
                                                onChange={(e) => setNewUserPassword(e.target.value)}
                                                className="px-2 py-1 border rounded-md text-sm w-32"
                                                autoFocus
                                            />
                                            <button onClick={() => handleSavePassword(user.id)} className="p-2 text-green-600 hover:bg-green-100 rounded-full" title="Save Password"><Save size={18}/></button>
                                            <button onClick={() => setEditingPasswordUserId(null)} className="p-2 text-gray-500 hover:bg-gray-100 rounded-full" title="Cancel"><X size={18}/></button>
                                        </div>
                                    ) : (
                                        <>
                                            <label htmlFor={`profile-upload-${user.id}`} className="p-2 text-blue-600 hover:bg-blue-100 rounded-full cursor-pointer" title="Change Profile Picture">
                                                <Edit size={18}/>
                                            </label>
                                            <button onClick={() => { setEditingPasswordUserId(user.id); setNewUserPassword(''); }} className="p-2 text-yellow-600 hover:bg-yellow-100 rounded-full text-sm font-semibold">
                                                Set Pass
                                            </button>
                                            <button onClick={() => removeUser(user.id)} className="p-2 text-red-600 hover:bg-red-100 rounded-full" title="Remove User"><Trash2 size={18}/></button>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;