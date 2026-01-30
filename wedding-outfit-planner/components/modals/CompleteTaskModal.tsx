import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Task, TaskStatus } from '../../types';
import { Upload, X } from 'lucide-react';

interface CompleteTaskModalProps {
  task: Task;
  onClose: () => void;
  viewOnly?: boolean;
}

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });
};

const CompleteTaskModal: React.FC<CompleteTaskModalProps> = ({ task, onClose, viewOnly = false }) => {
  const { completeTask } = useAppContext();
  const [images, setImages] = useState<string[]>(task.completionImages); // Holds URLs for existing, base64 for new
  const [newImagesBase64, setNewImagesBase64] = useState<string[]>([]);


  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      // FIX: Explicitly specify the generic type for Array.from as TypeScript may not correctly infer the type from a FileList. This resolves the error on the following line.
      const files = Array.from<File>(e.target.files);
      const base64Promises = files.map(file => fileToBase64(file));
      const newBase64Images = await Promise.all(base64Promises);
      
      const combined = [...images, ...newBase64Images];
      const combinedBase64 = [...newImagesBase64, ...newBase64Images];

      setImages(combined.slice(0, 3));
      setNewImagesBase64(combinedBase64.slice(0, 3));
    }
  };
  
  const removeImage = (index: number) => {
    const imageUrl = images[index];
    // This simple logic assumes new images are appended. A more robust solution would track them separately.
    const base64Index = newImagesBase64.findIndex(b64 => imageUrl.startsWith('data:image'));
    if (base64Index > -1) {
        setNewImagesBase64(prev => prev.filter((_, i) => i !== base64Index));
    }
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (images.length === 0 && newImagesBase64.length < 2) {
        alert('Please upload 2-3 photos to complete the task.');
        return;
    }
    await completeTask(task.id, newImagesBase64);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
        <div className="p-6 border-b flex justify-between items-center">
            <h2 className="text-2xl font-bold text-rose-800">{viewOnly ? 'Task Proof' : 'Complete Task'}</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-3xl">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <p className="font-semibold text-gray-800">Task:</p>
            <p className="text-gray-600 p-3 bg-gray-100 rounded-md">{task.title}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{viewOnly ? 'Completion Photos:' : 'Upload 2-3 photos as proof:'}</label>
            <div className="grid grid-cols-3 gap-2">
                {images.map((img, index) => (
                    <div key={index} className="relative aspect-square group">
                        <img src={img} alt="proof" className="w-full h-full object-cover rounded-lg"/>
                        {!viewOnly && (
                            <button type="button" onClick={() => removeImage(index)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition">
                                <X size={14}/>
                            </button>
                        )}
                    </div>
                ))}

                {!viewOnly && images.length < 3 && (
                     <label htmlFor="task-image-upload" className="flex flex-col items-center justify-center aspect-square border-2 border-dashed border-rose-300 rounded-lg text-rose-400 hover:bg-rose-50 hover:border-rose-400 transition cursor-pointer">
                        <Upload size={32} />
                        <span className="text-xs mt-1">Upload</span>
                    </label>
                )}
            </div>
            <input
              type="file"
              id="task-image-upload"
              onChange={handleFileUpload}
              className="hidden"
              multiple
              accept="image/*"
              disabled={viewOnly}
            />
          </div>
          <div className="flex justify-end pt-2">
            <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md mr-2 hover:bg-gray-300">
                {viewOnly ? 'Close' : 'Cancel'}
            </button>
            {!viewOnly && <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600">Mark as Complete</button>}
          </div>
        </form>
      </div>
    </div>
  );
};

export default CompleteTaskModal;