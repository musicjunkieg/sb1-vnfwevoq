import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DayOfWeek, Poll, AvailabilityMap, Respondent, TimeSlot } from '../../types/poll';
import { cn } from '../../utils/cn';

interface AvailabilityGridProps {
  poll: Poll;
  availability: AvailabilityMap;
  onChange: (availability: AvailabilityMap) => void;
  isEditable: boolean;
  respondents: Respondent[];
}

export const AvailabilityGrid: React.FC<AvailabilityGridProps> = ({
  poll,
  availability,
  onChange,
  isEditable,
  respondents,
}) => {
  const [isSelecting, setIsSelecting] = useState(false);
  const [isDeselecting, setIsDeselecting] = useState(false);
  const [lastInteractedCell, setLastInteractedCell] = useState<string | null>(null);
  
  const toggleTimeSlot = (day: DayOfWeek, time: string, forceValue?: boolean) => {
    if (!isEditable) return;
    
    const isAvailable = availability[day].includes(time);
    let newAvailability;
    
    if (forceValue !== undefined) {
      if (forceValue === isAvailable) return; // No change needed
      
      newAvailability = {
        ...availability,
        [day]: forceValue 
          ? [...availability[day], time]
          : availability[day].filter(t => t !== time),
      };
    } else {
      newAvailability = {
        ...availability,
        [day]: isAvailable 
          ? availability[day].filter(t => t !== time)
          : [...availability[day], time],
      };
    }
    
    onChange(newAvailability);
    setLastInteractedCell(`${day}-${time}`);
  };
  
  const handleMouseDown = (day: DayOfWeek, time: string) => {
    if (!isEditable) return;
    
    const isAvailable = availability[day].includes(time);
    
    // Start selecting or deselecting based on the current cell state
    if (isAvailable) {
      setIsDeselecting(true);
      toggleTimeSlot(day, time, false);
    } else {
      setIsSelecting(true);
      toggleTimeSlot(day, time, true);
    }
  };
  
  const handleMouseEnter = (day: DayOfWeek, time: string) => {
    if (!isEditable || (!isSelecting && !isDeselecting)) return;
    
    if (isSelecting) {
      toggleTimeSlot(day, time, true);
    } else if (isDeselecting) {
      toggleTimeSlot(day, time, false);
    }
  };
  
  const handleMouseUp = () => {
    setIsSelecting(false);
    setIsDeselecting(false);
  };
  
  // Calculate the number of respondents available for each time slot
  const getAvailabilityCount = (day: DayOfWeek, time: string): number => {
    return respondents.filter(resp => 
      resp.availability[day] && resp.availability[day].includes(time)
    ).length;
  };
  
  // Get a color intensity based on availability count
  const getColorIntensity = (day: DayOfWeek, time: string): string => {
    if (respondents.length === 0) return 'bg-white';
    
    const count = getAvailabilityCount(day, time);
    if (count === 0) return 'bg-white';
    
    const percentage = count / respondents.length;
    
    if (percentage < 0.25) return 'bg-green-50';
    if (percentage < 0.5) return 'bg-green-100';
    if (percentage < 0.75) return 'bg-green-200';
    return 'bg-green-300';
  };
  
  return (
    <div 
      className="overflow-x-auto"
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <div className="min-w-max">
        <div className="flex">
          <div className="w-20 flex-shrink-0"></div>
          {poll.days.map((day) => (
            <div 
              key={day} 
              className="flex-1 min-w-[110px] px-2 py-3 text-center font-medium text-slate-700 bg-slate-50 border-b border-slate-200"
            >
              {day.substring(0, 3)}
            </div>
          ))}
        </div>
        
        <div className="relative">
          {poll.timeSlots.map((timeSlot) => (
            <div key={timeSlot.time} className="flex">
              <div className="w-20 flex-shrink-0 px-2 py-3 text-right text-xs text-slate-500 border-r border-slate-200">
                {timeSlot.label}
              </div>
              
              {poll.days.map((day) => {
                const isAvailable = availability[day]?.includes(timeSlot.time) || false;
                const isInteracted = lastInteractedCell === `${day}-${timeSlot.time}`;
                
                return (
                  <div
                    key={`${day}-${timeSlot.time}`}
                    className={cn(
                      "flex-1 min-w-[110px] px-1 py-1 border-b border-r border-slate-100",
                      isEditable ? "cursor-pointer" : "cursor-default",
                      isEditable ? "" : getColorIntensity(day, timeSlot.time)
                    )}
                    onMouseDown={() => handleMouseDown(day, timeSlot.time)}
                    onMouseEnter={() => handleMouseEnter(day, timeSlot.time)}
                  >
                    <motion.div
                      initial={false}
                      animate={{ 
                        scale: isInteracted ? [1, 1.1, 1] : 1,
                        backgroundColor: isAvailable ? '#3B82F6' : 'transparent',
                      }}
                      transition={{ duration: 0.2 }}
                      className={cn(
                        "w-full h-7 rounded",
                        isEditable && !isAvailable && "hover:bg-blue-50 border border-dashed border-slate-200",
                        isEditable && isAvailable && "bg-blue-500",
                      )}
                    >
                      {!isEditable && respondents.length > 0 && (
                        <div className="h-full flex items-center justify-center">
                          {getAvailabilityCount(day, timeSlot.time) > 0 && (
                            <span className="text-xs font-medium text-slate-700">
                              {getAvailabilityCount(day, timeSlot.time)}
                            </span>
                          )}
                        </div>
                      )}
                    </motion.div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};