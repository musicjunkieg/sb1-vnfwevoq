import React from 'react';
import { motion } from 'framer-motion';
import { DayOfWeek } from '../../types/poll';
import { allDays, weekdays } from '../../utils/timeUtils';
import { cn } from '../../utils/cn';

interface DaySelectorProps {
  selectedDays: DayOfWeek[];
  onChange: (days: DayOfWeek[]) => void;
}

export const DaySelector: React.FC<DaySelectorProps> = ({ selectedDays, onChange }) => {
  const toggleDay = (day: DayOfWeek) => {
    if (selectedDays.includes(day)) {
      onChange(selectedDays.filter(d => d !== day));
    } else {
      onChange([...selectedDays, day]);
    }
  };
  
  const selectAll = () => {
    onChange([...allDays]);
  };
  
  const selectWeekdays = () => {
    onChange([...weekdays]);
  };
  
  const clearAll = () => {
    onChange([]);
  };
  
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 mb-2">
        <button
          type="button"
          onClick={selectAll}
          className="text-xs px-3 py-1 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
        >
          All days
        </button>
        <button
          type="button"
          onClick={selectWeekdays}
          className="text-xs px-3 py-1 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
        >
          Weekdays
        </button>
        <button
          type="button"
          onClick={clearAll}
          className="text-xs px-3 py-1 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
        >
          Clear
        </button>
      </div>
      
      <div className="grid grid-cols-7 gap-2">
        {allDays.map((day) => (
          <motion.button
            key={day}
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => toggleDay(day)}
            className={cn(
              "flex flex-col items-center justify-center p-3 rounded-lg transition-colors",
              selectedDays.includes(day)
                ? "bg-blue-100 text-blue-700 border-2 border-blue-400"
                : "bg-white text-slate-700 border-2 border-slate-200 hover:border-blue-300"
            )}
          >
            <span className="text-xs font-medium mb-1">{day.substring(0, 3)}</span>
            {selectedDays.includes(day) && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-2 h-2 rounded-full bg-blue-500"
              />
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
};