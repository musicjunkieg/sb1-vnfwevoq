import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { CreatePollPage } from './pages/CreatePollPage';
import { RespondPage } from './pages/RespondPage';
import { ResultsPage } from './pages/ResultsPage';
import { Header } from './components/layout/Header';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Header />
        
        <main className="flex-1 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/create" element={<CreatePollPage />} />
            <Route path="/respond/:pollId" element={<RespondPage />} />
            <Route path="/poll/:pollId" element={<ResultsPage />} />
            <Route path="/poll/:pollId/results" element={<ResultsPage />} />
          </Routes>
        </main>
        
        <footer className="bg-white border-t border-slate-200 py-6">
          <div className="container mx-auto px-4 text-center text-sm text-slate-500">
            &copy; {new Date().getFullYear()} MeetTime - All rights reserved
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;