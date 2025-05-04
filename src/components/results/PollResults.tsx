import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePollStore } from '../../store/pollStore';
import { Button } from '../ui/Button';
import { AvailabilityGrid } from '../respond/AvailabilityGrid';
import { motion } from 'framer-motion';
import { calculateBestMeetingTimes, createEmptyAvailability, formatMeetingLength } from '../../utils/timeUtils';
import { Clock, Copy, ExternalLink, User, Users } from 'lucide-react';

export const PollResults: React.FC = () => {
  const { pollId } = useParams<{ pollId: string }>();
  const navigate = useNavigate();
  
  const poll = usePollStore((state) => pollId ? state.getPoll(pollId) : undefined);
  
  useEffect(() => {
    if (pollId && poll) {
      usePollStore.getState().setCurrentPoll(pollId);
    }
  }, [pollId, poll]);
  
  if (!poll) {
    return (
      <div className="text-center p-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Poll Not Found</h2>
        <p className="text-slate-700 mb-6">The poll you're looking for might have been removed or does not exist.</p>
        <Button onClick={() => navigate('/')}>Go Home</Button>
      </div>
    );
  }
  
  const copyPollLink = () => {
    const link = `${window.location.origin}/respond/${pollId}`;
    navigator.clipboard.writeText(link);
    alert('Poll link copied to clipboard!');
  };
  
  const bestMeetingTimes = calculateBestMeetingTimes(
    poll.days,
    poll.timeSlots,
    poll.respondents,
    poll.meetingLength
  );
  
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 mb-8">
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h1 className="text-2xl font-bold text-slate-900">{poll.title}</h1>
            
            <div className="flex items-center space-x-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={copyPollLink}
              >
                <Copy className="h-4 w-4 mr-1" />
                Copy Link
              </Button>
              
              <Button 
                variant="default" 
                size="sm" 
                onClick={() => navigate(`/respond/${pollId}`)}
              >
                <ExternalLink className="h-4 w-4 mr-1" />
                Respond
              </Button>
            </div>
          </div>
          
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
            
            <div className="flex items-center">
              <Users className="h-4 w-4 mr-1 text-blue-600" />
              <span className="font-medium mr-2">Responses:</span>
              <span>{poll.respondents.length}</span>
            </div>
          </div>
        </div>
      </div>
      
      {poll.respondents.length > 0 ? (
        <>
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 mb-8">
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-slate-900">Best Meeting Times</h2>
              
              <div className="space-y-4">
                {poll.days.map((day) => {
                  const dayTimes = bestMeetingTimes[day] || [];
                  const optimalTimes = dayTimes.filter(t => t.score > 0).slice(0, 3);
                  
                  if (optimalTimes.length === 0) {
                    return (
                      <div key={day} className="p-4 bg-slate-50 rounded-lg">
                        <h3 className="font-medium text-slate-900">{day}</h3>
                        <p className="text-sm text-slate-500">No common availability</p>
                      </div>
                    );
                  }
                  
                  return (
                    <motion.div 
                      key={day}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="p-4 bg-slate-50 rounded-lg"
                    >
                      <h3 className="font-medium text-slate-900 mb-2">{day}</h3>
                      <div className="space-y-2">
                        {optimalTimes.map((timeData, index) => {
                          const timeSlot = poll.timeSlots.find(ts => ts.time === timeData.time);
                          if (!timeSlot) return null;
                          
                          const percentage = Math.round((timeData.score / poll.respondents.length) * 100);
                          
                          return (
                            <div key={index} className="flex items-center justify-between">
                              <div className="text-sm font-medium">
                                {timeSlot.label}
                              </div>
                              <div className="flex items-center">
                                <div className="w-32 bg-slate-200 rounded-full h-2.5 mr-2">
                                  <div 
                                    className="bg-blue-600 h-2.5 rounded-full" 
                                    style={{ width: `${percentage}%` }}
                                  ></div>
                                </div>
                                <span className="text-xs text-slate-700">{timeData.score}/{poll.respondents.length}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 mb-8">
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-slate-900">Availability Heatmap</h2>
              <div className="overflow-hidden">
                <AvailabilityGrid
                  poll={poll}
                  availability={createEmptyAvailability()}
                  onChange={() => {}}
                  isEditable={false}
                  respondents={poll.respondents}
                />
              </div>
              <div className="flex justify-center items-center space-x-4 pt-2">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-white border border-slate-200 rounded mr-1"></div>
                  <span className="text-xs text-slate-700">0%</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-green-100 rounded mr-1"></div>
                  <span className="text-xs text-slate-700">25%</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-green-200 rounded mr-1"></div>
                  <span className="text-xs text-slate-700">50%</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-green-300 rounded mr-1"></div>
                  <span className="text-xs text-slate-700">75%+</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 mb-8">
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-slate-900">Respondents</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {poll.respondents.map((respondent) => (
                  <div 
                    key={respondent.id}
                    className="p-4 rounded-lg border border-slate-200 bg-slate-50"
                  >
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                        <User className="h-4 w-4" />
                      </div>
                      <div className="font-medium">{respondent.name}</div>
                    </div>
                    
                    <div className="text-sm text-slate-700">
                      {Object.entries(respondent.availability).map(([day, times]) => {
                        if (times.length === 0 || !poll.days.includes(day as any)) return null;
                        
                        return (
                          <div key={day} className="mb-2">
                            <span className="font-medium">{day}: </span>
                            <span>
                              {times.length} time slot{times.length > 1 ? 's' : ''}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 text-center">
          <div className="py-8 space-y-4">
            <h2 className="text-xl font-semibold text-slate-900">No Responses Yet</h2>
            <p className="text-slate-700 max-w-md mx-auto">
              Share the poll link with your team members to collect their availability.
            </p>
            <div className="flex justify-center space-x-4 pt-4">
              <Button 
                variant="outline" 
                onClick={copyPollLink}
              >
                <Copy className="h-4 w-4 mr-1" />
                Copy Link
              </Button>
              
              <Button 
                variant="default" 
                onClick={() => navigate(`/respond/${pollId}`)}
              >
                <ExternalLink className="h-4 w-4 mr-1" />
                Respond
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};