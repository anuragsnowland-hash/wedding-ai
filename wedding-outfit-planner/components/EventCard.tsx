
import React from 'react';
import { WeddingEvent } from '../types';
import OutfitSection from './OutfitSection';

interface EventCardProps {
  event: WeddingEvent;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  return (
    <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
      <div className="p-6 bg-gradient-to-r from-rose-400 to-red-400">
        <h3 className="text-2xl font-bold text-white text-center">{event.name}</h3>
      </div>
      <div className="p-6 space-y-6">
        <OutfitSection eventId={event.id} role="bride" outfits={event.brideOutfits} />
        <div className="border-t border-rose-200"></div>
        <OutfitSection eventId={event.id} role="groom" outfits={event.groomOutfits} />
      </div>
    </div>
  );
};

export default EventCard;
