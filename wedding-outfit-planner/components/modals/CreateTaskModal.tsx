import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { TaskStatus } from '../../types';

interface CreateTaskModalProps {
  onClose: () => void;
}

const CreateTaskModal: React.FC<CreateTaskModalProps> = ({ onClose }) => {
  const { users, currentUser, addTask } = useAppContext();
  const [title, setTitle] = useState('');
  const [assignedTo, setAssignedTo] = useState(users.find(u => !u.isAdmin)?.id || '');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !assignedTo || !currentUser) return;

    await addTask({
      title,
      assignedBy: currentUser.id,
      assignedTo,
      status: TaskStatus.PENDING,
      completionImages: [],
      createdAt: Date.now(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
        <div className="p-6 border-b flex justify-between items-center">
            <h2 className="text-2xl font-bold text-rose-800">Assign New Task</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-3xl">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Task Description</label>
            <textarea
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-rose-500 focus:border-rose-500 bg-white text-gray-900"
              rows={3}
              required
            />
          </div>
          <div>
            <label htmlFor="assignedTo" className="block text-sm font-medium text-gray-700 mb-1">Assign To</label>
            <select
              id="assignedTo"
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-rose-500 focus:border-rose-500 bg-white text-gray-900"
              required
            >
              {users.map(user => (
                <option key={user.id} value={user.id}>{user.name}</option>
              ))}
            </select>
          </div>
          <div className="flex justify-end pt-2">
            <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md mr-2 hover:bg-gray-300">Cancel</button>
            <button type="submit" className="bg-rose-500 text-white px-4 py-2 rounded-md hover:bg-rose-600">Assign</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTaskModal;