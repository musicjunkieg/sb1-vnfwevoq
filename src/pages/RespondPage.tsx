import React from 'react';
import { PollResponseForm } from '../components/respond/PollResponseForm';

export const RespondPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Respond to Poll</h1>
        <p className="text-slate-700 mt-2">
          Mark your availability for this recurring meeting.
        </p>
      </div>
      
      <PollResponseForm />
    </div>
  );
};