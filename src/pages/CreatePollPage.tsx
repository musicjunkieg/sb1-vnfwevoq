import React from 'react';
import { PollCreationForm } from '../components/create/PollCreationForm';

export const CreatePollPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Create a Meeting Poll</h1>
        <p className="text-slate-700 mt-2">
          Set up your meeting details and share the poll with your team.
        </p>
      </div>
      
      <PollCreationForm />
    </div>
  );
};