import { DayOfWeek, TimeSlot, AvailabilityMap, Respondent, MeetingLength } from '../types/poll';

// Generate time slots from start time to end time with specified interval
export const generateTimeSlots = (startHour: number, endHour: number, intervalMinutes: number): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  
  for (let hour = startHour; hour < endHour; hour++) {
    for (let minute = 0; minute < 60; minute += intervalMinutes) {
      if (hour === endHour && minute > 0) break;
      
      const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      
      // Create 12-hour format label
      const hour12 = hour % 12 || 12;
      const period = hour < 12 ? 'AM' : 'PM';
      const label = `${hour12}:${minute.toString().padStart(2, '0')} ${period}`;
      
      slots.push({ time, label });
    }
  }
  
  return slots;
};

// Default time slots (8 AM to 6 PM, 30-minute intervals)
export const defaultTimeSlots = generateTimeSlots(8, 18, 30);

// All days of the week
export const allDays: DayOfWeek[] = [
  'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
];

// Weekdays only
export const weekdays: DayOfWeek[] = [
  'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'
];

// Create an empty availability map
export const createEmptyAvailability = (): AvailabilityMap => {
  return allDays.reduce((acc, day) => {
    acc[day] = [];
    return acc;
  }, {} as AvailabilityMap);
};

// Format meeting length for display
export const formatMeetingLength = (meetingLength: MeetingLength): string => {
  const hours = meetingLength.hours;
  const minutes = meetingLength.minutes;
  
  if (hours === 0) {
    return `${minutes} min`;
  } else if (minutes === 0) {
    return hours === 1 ? `1 hour` : `${hours} hours`;
  } else {
    return `${hours} hr ${minutes} min`;
  }
};

// Calculate the best meeting times based on all respondents' availability
export const calculateBestMeetingTimes = (
  days: DayOfWeek[],
  timeSlots: TimeSlot[],
  respondents: Respondent[],
  meetingLength: MeetingLength
) => {
  if (!respondents.length) return {};
  
  // Calculate how many consecutive time slots we need for the meeting
  const meetingLengthMinutes = meetingLength.hours * 60 + meetingLength.minutes;
  const slotInterval = timeSlots.length > 1 
    ? (parseInt(timeSlots[1].time.split(':')[1]) - parseInt(timeSlots[0].time.split(':')[1])) || 30
    : 30;
  const slotsNeeded = Math.ceil(meetingLengthMinutes / slotInterval);
  
  // Create a map to store how many people are available for each slot
  const availabilityScores: Record<DayOfWeek, Record<string, number>> = {};
  
  // Initialize the availability scores map
  days.forEach(day => {
    availabilityScores[day] = {};
    timeSlots.forEach(slot => {
      availabilityScores[day][slot.time] = 0;
    });
  });
  
  // Count how many people are available for each slot
  respondents.forEach(respondent => {
    days.forEach(day => {
      const availableTimes = respondent.availability[day] || [];
      availableTimes.forEach(time => {
        if (availabilityScores[day][time] !== undefined) {
          availabilityScores[day][time] += 1;
        }
      });
    });
  });
  
  // Find the best times for each day (times with consecutive slots that can fit the meeting length)
  const bestMeetingTimes: Record<DayOfWeek, { time: string, score: number }[]> = {};
  
  days.forEach(day => {
    bestMeetingTimes[day] = [];
    
    // Only process if we have time slots
    if (timeSlots.length < slotsNeeded) return;
    
    // Check each possible starting slot
    for (let i = 0; i <= timeSlots.length - slotsNeeded; i++) {
      const startSlot = timeSlots[i].time;
      
      // Calculate the minimum score across the required consecutive slots
      let minScore = respondents.length;
      for (let j = 0; j < slotsNeeded; j++) {
        if (i + j < timeSlots.length) {
          const slotTime = timeSlots[i + j].time;
          minScore = Math.min(minScore, availabilityScores[day][slotTime]);
        }
      }
      
      bestMeetingTimes[day].push({
        time: startSlot,
        score: minScore
      });
    }
    
    // Sort by score (highest first)
    bestMeetingTimes[day].sort((a, b) => b.score - a.score);
  });
  
  return bestMeetingTimes;
};