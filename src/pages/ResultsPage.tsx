import React from 'react';
import { PollResults } from '../components/results/PollResults';

export const ResultsPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Poll Results</h1>
        <p className="text-slate-700 mt-2">
          View responses and find the optimal meeting time.
        </p>
      </div>
      
      <PollResults />
    </div>
  );
};