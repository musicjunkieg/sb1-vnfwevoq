import React from 'react';
import { FrequencyOption, FrequencyType } from '../../types/poll';

interface FrequencySelectorProps {
  frequency: FrequencyOption;
  onChange: (frequency: FrequencyOption) => void;
}

export const FrequencySelector: React.FC<FrequencySelectorProps> = ({
  frequency,
  onChange
}) => {
  const handleTypeChange = (type: FrequencyType) => {
    if (type === 'custom') {
      onChange({ 
        type, 
        every: frequency.every || 1, 
        unit: frequency.unit || 'weeks' 
      });
    } else {
      onChange({ type });
    }
  };
  
  const handleEveryChange = (every: number) => {
    onChange({
      ...frequency,
      every,
    });
  };
  
  const handleUnitChange = (unit: 'days' | 'weeks') => {
    onChange({
      ...frequency,
      unit,
    });
  };
  
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {(['daily', 'weekly', 'monthly', 'custom'] as FrequencyType[]).map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => handleTypeChange(type)}
            className={`p-3 rounded-lg border-2 text-sm font-medium transition-colors ${
              frequency.type === type
                ? 'bg-blue-50 border-blue-500 text-blue-700'
                : 'bg-white border-slate-200 text-slate-700 hover:border-blue-300'
            }`}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>
      
      {frequency.type === 'custom' && (
        <div className="flex items-center space-x-2 p-4 bg-slate-50 rounded-lg">
          <span className="text-sm text-slate-700">Every</span>
          <select
            value={frequency.every}
            onChange={(e) => handleEveryChange(Number(e.target.value))}
            className="rounded-md border-slate-300 shadow-sm text-sm focus:border-blue-500 focus:ring-blue-500"
          >
            {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>
          
          <select
            value={frequency.unit}
            onChange={(e) => handleUnitChange(e.target.value as 'days' | 'weeks')}
            className="rounded-md border-slate-300 shadow-sm text-sm focus:border-blue-500 focus:ring-blue-500"
          >
            <option value="days">day(s)</option>
            <option value="weeks">week(s)</option>
          </select>
        </div>
      )}
    </div>
  );
};