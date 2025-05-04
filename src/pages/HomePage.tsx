import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { usePollStore } from '../store/pollStore';
import { Button } from '../components/ui/Button';
import { Calendar, Check, Clock, Pencil, Share2, Users } from 'lucide-react';
import { formatMeetingLength } from '../utils/timeUtils';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const polls = usePollStore((state) => state.polls);
  
  const features = [
    {
      icon: <Calendar className="h-5 w-5 text-blue-600" />,
      title: 'Flexible Scheduling',
      description: 'Set up daily, weekly, monthly or custom recurring meetings.',
    },
    {
      icon: <Clock className="h-5 w-5 text-blue-600" />,
      title: 'Precise Time Control',
      description: 'Specify exact meeting duration and available time slots.',
    },
    {
      icon: <Users className="h-5 w-5 text-blue-600" />,
      title: 'Simple Response Collection',
      description: 'Participants can easily mark their availability with a few clicks.',
    },
    {
      icon: <Check className="h-5 w-5 text-blue-600" />,
      title: 'Smart Optimization',
      description: 'Automatically find the best meeting times based on everyone\'s availability.',
    },
  ];
  
  return (
    <div>
      <section className="bg-gradient-to-b from-blue-50 to-white py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-5xl font-bold text-slate-900 mb-4"
            >
              Schedule Recurring Meetings <br className="hidden md:block" />
              <span className="text-blue-600">Without The Hassle</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl text-slate-700 max-w-2xl mx-auto"
            >
              Create polls for recurring meetings, collect availability from your team, 
              and find the perfect time slot that works for everyone.
            </motion.p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex justify-center mb-16"
          >
            <Button 
              size="lg" 
              onClick={() => navigate('/create')}
              className="text-lg px-8 py-3 h-auto"
            >
              <Calendar className="h-5 w-5 mr-2" />
              Create a Poll
            </Button>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
                className="bg-white p-6 rounded-lg shadow-sm border border-slate-200"
              >
                <div className="rounded-full bg-blue-50 w-12 h-12 flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-700">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Your Polls</h2>
          </div>
          
          {polls.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {polls.map((poll) => (
                <motion.div
                  key={poll.id}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden"
                >
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-slate-900 mb-2 truncate">
                      {poll.title}
                    </h3>
                    <p className="text-sm text-slate-500 mb-4 h-10 overflow-hidden">
                      {poll.description || "No description"}
                    </p>
                    
                    <div className="flex flex-wrap gap-x-4 gap-y-2 mb-4 text-xs text-slate-700">
                      <div className="flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        <span>{formatMeetingLength(poll.meetingLength)}</span>
                      </div>
                      <div className="flex items-center">
                        <Users className="h-3 w-3 mr-1" />
                        <span>{poll.respondents.length} responses</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between pt-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => navigate(`/poll/${poll.id}`)}
                      >
                        <Pencil className="h-3 w-3 mr-1" />
                        Manage
                      </Button>
                      
                      <Button 
                        variant="default" 
                        size="sm" 
                        onClick={() => navigate(`/respond/${poll.id}`)}
                      >
                        <Share2 className="h-3 w-3 mr-1" />
                        Share
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-slate-50 rounded-lg">
              <Calendar className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-slate-700 mb-2">No polls yet</h3>
              <p className="text-slate-500 mb-6">Create your first poll to get started</p>
              <Button onClick={() => navigate('/create')}>
                <Calendar className="h-4 w-4 mr-2" />
                Create a Poll
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};