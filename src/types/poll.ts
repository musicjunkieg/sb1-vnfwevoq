export type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export type TimeSlot = {
  time: string; // format: "HH:MM" (24-hour)
  label: string; // format: "HH:MM AM/PM"
};

export type FrequencyType = 'daily' | 'weekly' | 'monthly' | 'custom';

export type FrequencyOption = {
  type: FrequencyType;
  every?: number; // Used for custom frequency (every X days/weeks)
  unit?: 'days' | 'weeks'; // Used for custom frequency
};

export type MeetingLength = {
  hours: number;
  minutes: number;
};

export type AvailabilityMap = Record<DayOfWeek, string[]>; // Array of selected time slots (in "HH:MM" format)

export type Respondent = {
  id: string;
  name: string;
  availability: AvailabilityMap;
};

export type Poll = {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  createdBy: string;
  frequency: FrequencyOption;
  days: DayOfWeek[];
  timeSlots: TimeSlot[];
  meetingLength: MeetingLength;
  respondents: Respondent[];
};