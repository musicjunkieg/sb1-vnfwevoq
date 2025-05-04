import React from 'react';
import { MeetingLength } from '../../types/poll';

interface MeetingLengthSelectorProps {
  meetingLength: MeetingLength;
  onChange: (length: MeetingLength) => void;
}

export const MeetingLengthSelector: React.FC<MeetingLengthSelectorProps> = ({
  meetingLength,
  onChange
}) => {
  const handleHoursChange = (hours: number) => {
    onChange({
      ...meetingLength,
      hours,
    });
  };
  
  const handleMinutesChange = (minutes: number) => {
    onChange({
      ...meetingLength,
      minutes,
    });
  };
  
  // Predefined meeting lengths
  const presetLengths: MeetingLength[] = [
    { hours: 0, minutes: 30 },
    { hours: 1, minutes: 0 },
    { hours: 1, minutes: 30 },
    { hours: 2, minutes: 0 },
  ];
  
  const isPresetSelected = (preset: MeetingLength) => {
    return preset.hours === meetingLength.hours && preset.minutes === meetingLength.minutes;
  };
  
  const selectPreset = (preset: MeetingLength) => {
    onChange(preset);
  };
  
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {presetLengths.map((preset, index) => {
          const label = preset.hours === 0 
            ? `${preset.minutes} min` 
            : preset.minutes === 0 
              ? `${preset.hours} hour${preset.hours > 1 ? 's' : ''}` 
              : `${preset.hours}h ${preset.minutes}m`;
              
          return (
            <button
              key={index}
              type="button"
              onClick={() => selectPreset(preset)}
              className={`p-3 rounded-lg border-2 text-sm font-medium transition-colors ${
                isPresetSelected(preset)
                  ? 'bg-blue-50 border-blue-500 text-blue-700'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-blue-300'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
      
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 bg-slate-50 rounded-lg">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Hours</label>
          <select
            value={meetingLength.hours}
            onChange={(e) => handleHoursChange(Number(e.target.value))}
            className="block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          >
            {Array.from({ length: 9 }, (_, i) => i).map((hour) => (
              <option key={hour} value={hour}>
                {hour}
              </option>
            ))}
          </select>
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Minutes</label>
          <select
            value={meetingLength.minutes}
            onChange={(e) => handleMinutesChange(Number(e.target.value))}
            className="block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          >
            {[0, 15, 30, 45].map((minute) => (
              <option key={minute} value={minute}>
                {minute}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};