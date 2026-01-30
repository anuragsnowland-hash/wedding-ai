
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Task, TaskStatus } from '../types';
import CreateTaskModal from './modals/CreateTaskModal';
import CompleteTaskModal from './modals/CompleteTaskModal';
import { CheckCircle2, Clock, PlusCircle, Eye } from 'lucide-react';

const TaskCard: React.FC<{ task: Task; onComplete: () => void; onView: () => void }> = ({ task, onComplete, onView }) => {
    const { state } = useAppContext();
    const assignedByName = state.users.find(u => u.id === task.assignedBy)?.name || 'Unknown';
    const assignedToName = state.users.find(u => u.id === task.assignedTo)?.name || 'Unknown';
    const isCompleted = task.status === TaskStatus.COMPLETED;

    return (
        <div className={`p-4 rounded-lg shadow transition-all duration-300 ${isCompleted ? 'bg-green-100/70' : 'bg-amber-100/70'}`}>
            <div className="flex justify-between items-start">
                <p className="font-semibold text-gray-800 flex-1 pr-2">{task.title}</p>
                {isCompleted ? (
                    <span className="flex items-center text-sm text-green-700 bg-green-200 px-2 py-1 rounded-full">
                        <CheckCircle2 size={16} className="mr-1" /> Completed
                    </span>
                ) : (
                    <span className="flex items-center text-sm text-amber-700 bg-amber-200 px-2 py-1 rounded-full">
                        <Clock size={16} className="mr-1" /> Pending
                    </span>
                )}
            </div>
            <p className="text-sm text-gray-600 mt-2">
                From: <span className="font-medium">{assignedByName}</span> | To: <span className="font-medium">{assignedToName}</span>
            </p>
            <div className="mt-4 flex space-x-2">
                {!isCompleted && state.currentUser?.id === task.assignedTo && (
                    <button onClick={onComplete} className="text-sm bg-rose-500 text-white px-3 py-1 rounded-md hover:bg-rose-600 transition">
                        Complete Task
                    </button>
                )}
                {isCompleted && (
                     <button onClick={onView} className="text-sm bg-gray-500 text-white px-3 py-1 rounded-md hover:bg-gray-600 transition flex items-center">
                        <Eye size={14} className="mr-1" /> View Proof
                    </button>
                )}
            </div>
        </div>
    );
};


const TaskBoard: React.FC = () => {
    const { state } = useAppContext();
    const { tasks, currentUser } = state;
    const [isCreateModalOpen, setCreateModalOpen] = useState(false);
    const [taskToComplete, setTaskToComplete] = useState<Task | null>(null);
    const [taskToView, setTaskToView] = useState<Task | null>(null);

    const myTasks = tasks.filter(t => t.assignedTo === currentUser?.id);
    const otherTasks = tasks.filter(t => t.assignedTo !== currentUser?.id);

    return (
        <div className="mb-8 p-6 bg-white/50 backdrop-blur-sm rounded-2xl shadow-lg">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-3xl font-bold text-rose-800">Task Board</h2>
                <button onClick={() => setCreateModalOpen(true)} className="flex items-center bg-rose-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-rose-600 transition-transform transform hover:scale-105">
                    <PlusCircle size={20} className="mr-2" />
                    Assign Task
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tasks.map(task => (
                    <TaskCard 
                        key={task.id} 
                        task={task} 
                        onComplete={() => setTaskToComplete(task)}
                        onView={() => setTaskToView(task)}
                    />
                ))}
            </div>

            {isCreateModalOpen && <CreateTaskModal onClose={() => setCreateModalOpen(false)} />}
            {taskToComplete && <CompleteTaskModal task={taskToComplete} onClose={() => setTaskToComplete(null)} />}
             {taskToView && <CompleteTaskModal task={taskToView} onClose={() => setTaskToView(null)} viewOnly />}
        </div>
    );
};

export default TaskBoard;
