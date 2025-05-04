import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { nanoid } from 'nanoid';
import { Poll, Respondent, AvailabilityMap } from '../types/poll';

interface PollState {
  polls: Poll[];
  currentPoll: Poll | null;
  createPoll: (poll: Omit<Poll, 'id' | 'createdAt' | 'respondents'>) => string;
  getPoll: (id: string) => Poll | undefined;
  addRespondent: (pollId: string, name: string, availability: AvailabilityMap) => string;
  getRespondents: (pollId: string) => Respondent[];
  getCurrentPoll: () => Poll | null;
  setCurrentPoll: (id: string) => void;
}

export const usePollStore = create<PollState>()(
  persist(
    (set, get) => ({
      polls: [],
      currentPoll: null,
      
      createPoll: (pollData) => {
        const id = nanoid(10);
        const newPoll: Poll = {
          ...pollData,
          id,
          createdAt: new Date().toISOString(),
          respondents: [],
        };
        
        set((state) => ({
          polls: [...state.polls, newPoll],
          currentPoll: newPoll,
        }));
        
        return id;
      },
      
      getPoll: (id) => {
        return get().polls.find((poll) => poll.id === id);
      },
      
      addRespondent: (pollId, name, availability) => {
        const respondentId = nanoid(8);
        
        set((state) => ({
          polls: state.polls.map((poll) => 
            poll.id === pollId
              ? {
                  ...poll,
                  respondents: [
                    ...poll.respondents,
                    { id: respondentId, name, availability }
                  ]
                }
              : poll
          )
        }));
        
        // Also update current poll if it's the one we're adding to
        const currentPoll = get().currentPoll;
        if (currentPoll && currentPoll.id === pollId) {
          set({
            currentPoll: {
              ...currentPoll,
              respondents: [
                ...currentPoll.respondents, 
                { id: respondentId, name, availability }
              ]
            }
          });
        }
        
        return respondentId;
      },
      
      getRespondents: (pollId) => {
        const poll = get().getPoll(pollId);
        return poll ? poll.respondents : [];
      },
      
      getCurrentPoll: () => {
        return get().currentPoll;
      },
      
      setCurrentPoll: (id) => {
        const poll = get().getPoll(id);
        if (poll) {
          set({ currentPoll: poll });
        }
      }
    }),
    {
      name: 'meeting-poll-storage',
    }
  )
);