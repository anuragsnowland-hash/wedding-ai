
import React from 'react';
import { useAppContext } from '../context/AppContext';
import LoginPage from './LoginPage';
import Header from './Header';
import EventGrid from './EventGrid';
import TaskBoard from './TaskBoard';
import Chat from './Chat';
import GroupCallUI from './GroupCallUI';

const Dashboard: React.FC = () => {
  const { state } = useAppContext();
  const { currentUser } = state;

  if (!currentUser) {
    return <LoginPage />;
  }

  return (
    <div className="flex flex-col h-screen">
      <Header />
      <main className="flex-grow p-4 md:p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          <TaskBoard />
          <EventGrid />
        </div>
      </main>
      <Chat />
      <GroupCallUI />
    </div>
  );
};

export default Dashboard;
