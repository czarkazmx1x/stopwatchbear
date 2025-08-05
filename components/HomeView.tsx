import React from 'react';
import { UpArrowIcon, DownArrowIcon } from './icons';

interface HomeViewProps {
  setView: (view: 'stopwatch' | 'countdown') => void;
}

const HomeView: React.FC<HomeViewProps> = ({ setView }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-4xl bg-blue-500 text-white text-center p-4 rounded-lg shadow-lg mb-8">
        <p>Everybody needs a stopwatch at some point --- and there's never one around!</p>
        <p>Well... Now there is! Online Stopwatch and Online Countdown timers always available when you need it.</p>
      </div>

      <div className="w-full max-w-4xl bg-blue-800 text-white text-center p-4 rounded-lg shadow-lg mb-8">
        <h2 className="text-2xl font-bold">www.stopwatchbear.com</h2>
      </div>

      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-400 border border-gray-400 rounded-lg overflow-hidden shadow-2xl">
        {/* Stopwatch Panel */}
        <div 
          className="bg-white p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors"
          onClick={() => setView('stopwatch')}
          role="button"
          aria-label="Go to Stopwatch"
        >
          <h3 className="text-5xl font-bold text-gray-800 mb-6">Stopwatch</h3>
          <div className="w-48 h-48">
            <UpArrowIcon className="text-green-500 w-full h-full transform transition-transform hover:scale-110" />
          </div>
        </div>

        {/* Countdown Panel */}
        <div 
          className="bg-white p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors"
          onClick={() => setView('countdown')}
          role="button"
          aria-label="Go to Countdown Timer"
        >
          <h3 className="text-5xl font-bold text-gray-800 mb-6">Countdown</h3>
          <div className="w-48 h-48">
            <DownArrowIcon className="text-red-500 w-full h-full transform transition-transform hover:scale-110" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeView;