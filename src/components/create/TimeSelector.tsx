import React, { useState, useEffect } from 'react';
import { TimeSlot } from '../../types/poll';
import { defaultTimeSlots, generateTimeSlots } from '../../utils/timeUtils';
import { Button } from '../ui/Button';

interface TimeSelectorProps {
  selectedTimes: TimeSlot[];
  onChange: (times: TimeSlot[]) => void;
}

export const TimeSelector: React.FC<TimeSelectorProps> = ({
  selectedTimes,
  onChange
}) => {
  const [startHour, setStartHour] = useState(8);
  const [endHour, setEndHour] = useState(18);
  const [interval, setInterval] = useState(30);
  const [availableTimes, setAvailableTimes] = useState<TimeSlot[]>(defaultTimeSlots);
  
  const updateTimeSlots = () => {
    const newTimeSlots = generateTimeSlots(startHour, endHour, interval);
    setAvailableTimes(newTimeSlots);
    
    // Remove any selected times that are no longer in the available range
    const validSelectedTimes = selectedTimes.filter(selected => 
      newTimeSlots.some(newSlot => newSlot.time === selected.time)
    );
    
    onChange(validSelectedTimes);
  };
  
  useEffect(() => {
    updateTimeSlots();
  }, [startHour, endHour, interval]);
  
  const toggleTimeSlot = (timeSlot: TimeSlot) => {
    const isSelected = selectedTimes.some(slot => slot.time === timeSlot.time);
    
    if (isSelected) {
      onChange(selectedTimes.filter(slot => slot.time !== timeSlot.time));
    } else {
      onChange([...selectedTimes, timeSlot]);
    }
  };
  
  const selectAll = () => {
    onChange([...availableTimes]);
  };
  
  const clearAll = () => {
    onChange([]);
  };
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center gap-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Start Time</label>
          <select
            value={startHour}
            onChange={(e) => setStartHour(Number(e.target.value))}
            className="block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          >
            {Array.from({ length: 24 }, (_, i) => i).map(hour => {
              const hour12 = hour % 12 || 12;
              const period = hour < 12 ? 'AM' : 'PM';
              return (
                <option key={hour} value={hour}>
                  {hour12}:00 {period}
                </option>
              );
            })}
          </select>
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">End Time</label>
          <select
            value={endHour}
            onChange={(e) => setEndHour(Number(e.target.value))}
            className="block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          >
            {Array.from({ length: 24 }, (_, i) => i + 1).map(hour => {
              const hour12 = hour % 12 || 12;
              const period = hour < 12 ? 'AM' : 'PM';
              return (
                <option key={hour} value={hour}>
                  {hour12}:00 {period}
                </option>
              );
            })}
          </select>
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Interval</label>
          <select
            value={interval}
            onChange={(e) => setInterval(Number(e.target.value))}
            className="block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          >
            <option value={15}>15 minutes</option>
            <option value={30}>30 minutes</option>
            <option value={60}>1 hour</option>
          </select>
        </div>
      </div>
      
      <div className="flex justify-between">
        <div className="text-sm font-medium text-slate-700">
          Available Time Slots: <span className="text-blue-600">{availableTimes.length}</span>
        </div>
        <div className="flex gap-2">
          <Button 
            type="button" 
            variant="outline" 
            size="xs" 
            onClick={selectAll}
          >
            Select All
          </Button>
          <Button 
            type="button" 
            variant="outline" 
            size="xs" 
            onClick={clearAll}
          >
            Clear
          </Button>
        </div>
      </div>
      
      <div className="max-h-64 overflow-y-auto border border-slate-200 rounded-md p-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
          {availableTimes.map((timeSlot) => {
            const isSelected = selectedTimes.some(slot => slot.time === timeSlot.time);
            
            return (
              <button
                key={timeSlot.time}
                type="button"
                onClick={() => toggleTimeSlot(timeSlot)}
                className={`text-sm py-2 px-3 rounded-md transition-colors ${
                  isSelected 
                    ? 'bg-blue-100 text-blue-700 border border-blue-400' 
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-blue-300'
                }`}
              >
                {timeSlot.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};