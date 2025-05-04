import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { createEmptyAvailability } from '../../utils/timeUtils';
import { usePollStore } from '../../store/pollStore';
import { Button } from '../ui/Button';
import { AvailabilityGrid } from './AvailabilityGrid';
import { Clock, Info } from 'lucide-react';
import { formatMeetingLength } from '../../utils/timeUtils';

export const PollResponseForm: React.FC = () => {
  const { pollId } = useParams<{ pollId: string }>();
  const navigate = useNavigate();
  
  const poll = usePollStore((state) => pollId ? state.getPoll(pollId) : undefined);
  const addRespondent = usePollStore((state) => state.addRespondent);
  
  const [name, setName] = useState('');
  const [availability, setAvailability] = useState(createEmptyAvailability());
  
  if (!poll) {
    return (
      <div className="text-center p-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Poll Not Found</h2>
        <p className="text-slate-700 mb-6">The poll you're looking for might have been removed or does not exist.</p>
        <Button onClick={() => navigate('/')}>Go Home</Button>
      </div>
    );
  }
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!pollId || !name) {
      alert('Please enter your name');
      return;
    }
    
    // Check if at least one time slot is selected
    const hasSelectedTimeSlot = Object.values(availability).some(
      slots => slots.length > 0
    );
    
    if (!hasSelectedTimeSlot) {
      alert('Please select at least one available time slot');
      return;
    }
    
    const respondentId = addRespondent(pollId, name, availability);
    navigate(`/poll/${pollId}/results`);
  };
  
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 mb-8">
        <div className="space-y-4">
          <h1 className="text-2xl font-bold text-slate-900">{poll.title}</h1>
          
          {poll.description && (
            <p className="text-slate-700">{poll.description}</p>
          )}
          
          <div className="flex flex-wrap gap-6 text-sm text-slate-700">
            <div className="flex items-center">
              <span className="font-medium mr-2">Created by:</span>
              <span>{poll.createdBy}</span>
            </div>
            
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-1 text-blue-600" />
              <span className="font-medium mr-2">Meeting length:</span>
              <span>{formatMeetingLength(poll.meetingLength)}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 mb-8">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-slate-900">Your Availability</h2>
          
          <div className="flex items-start space-x-2 p-4 bg-blue-50 rounded-lg text-sm text-blue-800">
            <Info className="h-5 w-5 flex-shrink-0 text-blue-600" />
            <p>
              Click or drag across the time slots below to mark your availability. 
              The darker the shade, the more people are available at that time.
            </p>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700">
                  Your Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                  required
                />
              </div>
              
              <div>
                <AvailabilityGrid
                  poll={poll}
                  availability={availability}
                  onChange={setAvailability}
                  isEditable={true}
                  respondents={[]}
                />
              </div>
              
              <div className="flex justify-center pt-4">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  <Button 
                    type="submit" 
                    size="lg"
                  >
                    Submit Availability
                  </Button>
                </motion.div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};