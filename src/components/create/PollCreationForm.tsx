import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DayOfWeek, FrequencyOption, MeetingLength, TimeSlot } from '../../types/poll';
import { defaultTimeSlots, weekdays } from '../../utils/timeUtils';
import { usePollStore } from '../../store/pollStore';
import { DaySelector } from './DaySelector';
import { TimeSelector } from './TimeSelector';
import { FrequencySelector } from './FrequencySelector';
import { MeetingLengthSelector } from './MeetingLengthSelector';
import { Button } from '../ui/Button';
import { motion } from 'framer-motion';
import { Calendar, ChevronDown, ChevronUp, Clock, LayoutGrid, Repeat, Share2 } from 'lucide-react';

export const PollCreationForm: React.FC = () => {
  const navigate = useNavigate();
  const createPoll = usePollStore((state) => state.createPoll);
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [creatorName, setCreatorName] = useState('');
  const [frequency, setFrequency] = useState<FrequencyOption>({ type: 'weekly' });
  const [selectedDays, setSelectedDays] = useState<DayOfWeek[]>(weekdays);
  const [selectedTimes, setSelectedTimes] = useState<TimeSlot[]>(defaultTimeSlots);
  const [meetingLength, setMeetingLength] = useState<MeetingLength>({ hours: 1, minutes: 0 });
  
  const [expandedSection, setExpandedSection] = useState<string>('frequency');
  
  const toggleSection = (section: string) => {
    if (expandedSection === section) {
      setExpandedSection('');
    } else {
      setExpandedSection(section);
    }
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !creatorName || selectedDays.length === 0 || selectedTimes.length === 0) {
      alert('Please fill in all required fields');
      return;
    }
    
    const pollId = createPoll({
      title,
      description,
      createdBy: creatorName,
      frequency,
      days: selectedDays,
      timeSlots: selectedTimes,
      meetingLength,
    });
    
    navigate(`/poll/${pollId}`);
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
        <div className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-slate-700">
              Poll Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Weekly Team Meeting"
              className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
              required
            />
          </div>
          
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-slate-700">
              Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Regular team sync to discuss project progress"
              rows={3}
              className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            />
          </div>
          
          <div>
            <label htmlFor="creatorName" className="block text-sm font-medium text-slate-700">
              Your Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="creatorName"
              value={creatorName}
              onChange={(e) => setCreatorName(e.target.value)}
              placeholder="Your Name"
              className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
              required
            />
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
        <button
          type="button"
          onClick={() => toggleSection('frequency')}
          className="w-full flex items-center justify-between p-6 text-left border-b border-slate-200 bg-slate-50"
        >
          <div className="flex items-center space-x-3">
            <Repeat className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-medium text-slate-900">Meeting Frequency</h3>
          </div>
          {expandedSection === 'frequency' ? (
            <ChevronUp className="h-5 w-5 text-slate-500" />
          ) : (
            <ChevronDown className="h-5 w-5 text-slate-500" />
          )}
        </button>
        
        <motion.div
          initial={false}
          animate={{ 
            height: expandedSection === 'frequency' ? 'auto' : 0,
            opacity: expandedSection === 'frequency' ? 1 : 0 
          }}
          className="overflow-hidden"
        >
          <div className="p-6">
            <FrequencySelector 
              frequency={frequency} 
              onChange={setFrequency} 
            />
          </div>
        </motion.div>
        
        <button
          type="button"
          onClick={() => toggleSection('days')}
          className="w-full flex items-center justify-between p-6 text-left border-b border-slate-200 bg-slate-50"
        >
          <div className="flex items-center space-x-3">
            <Calendar className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-medium text-slate-900">
              Days of the Week <span className="text-red-500">*</span>
            </h3>
          </div>
          {expandedSection === 'days' ? (
            <ChevronUp className="h-5 w-5 text-slate-500" />
          ) : (
            <ChevronDown className="h-5 w-5 text-slate-500" />
          )}
        </button>
        
        <motion.div
          initial={false}
          animate={{ 
            height: expandedSection === 'days' ? 'auto' : 0,
            opacity: expandedSection === 'days' ? 1 : 0 
          }}
          className="overflow-hidden"
        >
          <div className="p-6">
            <DaySelector 
              selectedDays={selectedDays} 
              onChange={setSelectedDays} 
            />
          </div>
        </motion.div>
        
        <button
          type="button"
          onClick={() => toggleSection('times')}
          className="w-full flex items-center justify-between p-6 text-left border-b border-slate-200 bg-slate-50"
        >
          <div className="flex items-center space-x-3">
            <Clock className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-medium text-slate-900">
              Time Slots <span className="text-red-500">*</span>
            </h3>
          </div>
          {expandedSection === 'times' ? (
            <ChevronUp className="h-5 w-5 text-slate-500" />
          ) : (
            <ChevronDown className="h-5 w-5 text-slate-500" />
          )}
        </button>
        
        <motion.div
          initial={false}
          animate={{ 
            height: expandedSection === 'times' ? 'auto' : 0,
            opacity: expandedSection === 'times' ? 1 : 0 
          }}
          className="overflow-hidden"
        >
          <div className="p-6">
            <TimeSelector 
              selectedTimes={selectedTimes} 
              onChange={setSelectedTimes} 
            />
          </div>
        </motion.div>
        
        <button
          type="button"
          onClick={() => toggleSection('length')}
          className="w-full flex items-center justify-between p-6 text-left bg-slate-50"
        >
          <div className="flex items-center space-x-3">
            <LayoutGrid className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-medium text-slate-900">Meeting Length</h3>
          </div>
          {expandedSection === 'length' ? (
            <ChevronUp className="h-5 w-5 text-slate-500" />
          ) : (
            <ChevronDown className="h-5 w-5 text-slate-500" />
          )}
        </button>
        
        <motion.div
          initial={false}
          animate={{ 
            height: expandedSection === 'length' ? 'auto' : 0,
            opacity: expandedSection === 'length' ? 1 : 0 
          }}
          className="overflow-hidden"
        >
          <div className="p-6">
            <MeetingLengthSelector 
              meetingLength={meetingLength} 
              onChange={setMeetingLength} 
            />
          </div>
        </motion.div>
      </div>
      
      <div className="flex justify-center">
        <Button 
          type="submit" 
          size="lg"
        >
          <Share2 className="mr-2 h-4 w-4" />
          Create and Share Poll
        </Button>
      </div>
    </form>
  );
};