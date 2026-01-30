import React, { useRef } from 'react';
import { Outfit } from '../types';
import { useAppContext } from '../context/AppContext';
import { Upload } from 'lucide-react';

interface OutfitSectionProps {
  eventId: string;
  role: 'bride' | 'groom';
  outfits: Outfit[];
}

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });
};

const OutfitSection: React.FC<OutfitSectionProps> = ({ eventId, role, outfits }) => {
  const { addOutfit } = useAppContext();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const base64Url = await fileToBase64(file);
      await addOutfit(eventId, role, base64Url);
    }
  };

  return (
    <div>
      <h4 className="text-xl font-semibold text-rose-700 capitalize mb-4">{role}'s Outfit</h4>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {outfits.map(outfit => (
          <div key={outfit.id} className="relative aspect-square group">
            <img src={outfit.url} alt="outfit" className="w-full h-full object-cover rounded-lg shadow" />
          </div>
        ))}
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center justify-center aspect-square border-2 border-dashed border-rose-300 rounded-lg text-rose-400 hover:bg-rose-50 hover:border-rose-400 transition"
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            className="hidden"
            accept="image/*"
          />
          <Upload size={32} />
        </button>
      </div>
    </div>
  );
};

export default OutfitSection;