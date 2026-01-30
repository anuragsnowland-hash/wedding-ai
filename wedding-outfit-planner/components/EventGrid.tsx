
import React from 'react';
import { useAppContext } from '../context/AppContext';
import EventCard from './EventCard';

const EventGrid: React.FC = () => {
  const { state } = useAppContext();
  const { events } = state;

  return (
    <div>
      <h2 className="text-3xl font-bold text-rose-800 mb-6 text-center">Wedding Functions</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
};

export default EventGrid;
