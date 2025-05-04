import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calendar, Clock, Home } from 'lucide-react';
import { Button } from '../ui/Button';

export const Header: React.FC = () => {
  const location = useLocation();
  
  return (
    <header className="w-full bg-white border-b border-slate-200 shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Clock className="h-6 w-6 text-blue-600" />
          <Link to="/" className="text-xl font-semibold text-slate-900">MeetTime</Link>
        </div>
        
        <nav className="hidden md:flex items-center space-x-6">
          <Link 
            to="/" 
            className={`flex items-center space-x-1 text-sm font-medium ${
              location.pathname === '/' ? 'text-blue-600' : 'text-slate-700 hover:text-blue-600'
            }`}
          >
            <Home className="h-4 w-4" />
            <span>Home</span>
          </Link>
          
          <Link 
            to="/create" 
            className={`flex items-center space-x-1 text-sm font-medium ${
              location.pathname === '/create' ? 'text-blue-600' : 'text-slate-700 hover:text-blue-600'
            }`}
          >
            <Calendar className="h-4 w-4" />
            <span>Create Poll</span>
          </Link>
        </nav>
        
        <div className="flex items-center space-x-2">
          <Button 
            variant="default" 
            size="sm" 
            as={Link} 
            to="/create"
            className="md:hidden"
          >
            <Calendar className="h-4 w-4 mr-1" />
            Create
          </Button>
          
          <Button 
            variant="default" 
            size="sm" 
            as={Link} 
            to="/create"
            className="hidden md:flex"
          >
            <Calendar className="h-4 w-4 mr-1" />
            Create New Poll
          </Button>
        </div>
      </div>
    </header>
  );
};