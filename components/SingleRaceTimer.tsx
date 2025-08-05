import React from 'react';
import { useStopwatch } from '../hooks/useStopwatch';
import { formatTime } from '../helpers/time';
import { PlayIcon, PauseIcon, ResetIcon, CloseIcon } from './icons';

interface SingleRaceTimerProps {
  id: number;
  index: number;
  onRemove: (id: number) => void;
}

const SingleRaceTimer: React.FC<SingleRaceTimerProps> = ({ id, index, onRemove }) => {
  const { time, isRunning, start, stop, reset } = useStopwatch();

  return (
    <div className="bg-gray-50 border border-gray-300 rounded-lg shadow-md p-4 flex flex-col relative transition-transform hover:scale-105">
      <button 
        onClick={() => onRemove(id)}
        className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition-colors z-10"
        aria-label={`Remove Timer ${index}`}
      >
        <CloseIcon className="w-6 h-6" />
      </button>
      <h3 className="text-xl font-semibold text-gray-700 mb-2">Timer {index}</h3>
      <div className="font-mono text-4xl text-center bg-gray-200 text-gray-800 p-3 rounded-md mb-4 shadow-inner">
        {formatTime(time)}
      </div>
      <div className="flex justify-center space-x-4">
        <button
          onClick={isRunning ? stop : start}
          aria-label={isRunning ? `Pause Timer ${index}` : `Start Timer ${index}`}
          className={`w-20 h-10 rounded-lg flex items-center justify-center text-white transition-colors shadow-md active:scale-95 ${
            isRunning ? 'bg-orange-500 hover:bg-orange-600' : 'bg-green-500 hover:bg-green-600'
          }`}
        >
          {isRunning ? <PauseIcon className="w-6 h-6" /> : <PlayIcon className="w-6 h-6 pl-1" />}
        </button>
        <button
          onClick={reset}
          disabled={time === 0 && !isRunning}
          aria-label={`Reset Timer ${index}`}
          className="w-20 h-10 rounded-lg flex items-center justify-center text-white transition-colors shadow-md bg-red-500 hover:bg-red-600 disabled:bg-gray-400 disabled:cursor-not-allowed active:scale-95"
        >
          <ResetIcon className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default SingleRaceTimer;
