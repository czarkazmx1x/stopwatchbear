import React from 'react';
import { useStopwatch } from '../hooks/useStopwatch';
import { formatTime } from '../helpers/time';
import { PlayIcon, PauseIcon, ResetIcon, BackArrowIcon } from './icons';

interface StopwatchProps {
  onBack: () => void;
}

const Stopwatch: React.FC<StopwatchProps> = ({ onBack }) => {
  const { time, isRunning, start, stop, reset } = useStopwatch();

  return (
    <div className="flex flex-col items-center bg-white p-8 rounded-lg shadow-xl border border-gray-200 w-full max-w-2xl mx-auto">
       <button onClick={onBack} className="self-start flex items-center text-blue-600 hover:text-blue-800 mb-6 font-semibold">
          <BackArrowIcon className="w-5 h-5 mr-2" />
          Back to Home
       </button>
      <h2 className="text-4xl font-bold text-gray-700 mb-4">Stopwatch</h2>
      <p className="text-gray-600 mb-8 text-center max-w-lg">A simple and accurate online stopwatch. Click 'Start' to begin timing, 'Pause' to hold, and 'Reset' to clear the clock back to zero. Perfect for tracking activities, workouts, or any time-sensitive task.</p>
      <div className="font-mono text-8xl tracking-tight bg-gray-200 text-gray-800 p-6 rounded-lg w-full text-center shadow-inner mb-8">
        {formatTime(time)}
      </div>
      <div className="flex space-x-6">
        <button
          onClick={isRunning ? stop : start}
          aria-label={isRunning ? 'Pause stopwatch' : 'Start stopwatch'}
          className="w-32 h-32 rounded-full flex items-center justify-center text-white transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-offset-white active:scale-95 shadow-lg bg-green-500 hover:bg-green-600 focus:ring-green-400"
        >
          {isRunning ? <PauseIcon className="w-12 h-12" /> : <PlayIcon className="w-12 h-12 pl-2" />}
        </button>
        <button
          onClick={reset}
          disabled={time === 0 && !isRunning}
          aria-label="Reset stopwatch"
          className="w-32 h-32 rounded-full flex items-center justify-center text-white transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-offset-white active:scale-95 shadow-lg bg-red-500 hover:bg-red-600 focus:ring-red-400 disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          <ResetIcon className="w-12 h-12" />
        </button>
      </div>
    </div>
  );
};

export default Stopwatch;