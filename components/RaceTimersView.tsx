import React, { useState, useCallback } from 'react';
import SingleRaceTimer from './SingleRaceTimer';
import { BackArrowIcon } from './icons';

interface RaceTimersViewProps {
  onBack: () => void;
}

interface Timer {
  id: number;
}

let nextId = 0;

const RaceTimersView: React.FC<RaceTimersViewProps> = ({ onBack }) => {
  const [timers, setTimers] = useState<Timer[]>([]);

  const addTimer = useCallback(() => {
    setTimers(prevTimers => [...prevTimers, { id: nextId++ }]);
  }, []);

  const removeTimer = useCallback((idToRemove: number) => {
    setTimers(prevTimers => prevTimers.filter(timer => timer.id !== idToRemove));
  }, []);

  return (
    <div className="flex flex-col items-center bg-white p-6 md:p-8 rounded-lg shadow-xl border border-gray-200 w-full max-w-6xl mx-auto">
      <button onClick={onBack} className="self-start flex items-center text-blue-600 hover:text-blue-800 mb-6 font-semibold">
        <BackArrowIcon className="w-5 h-5 mr-2" />
        Back to Home
      </button>
      <div className="w-full flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
        <h2 className="text-4xl font-bold text-gray-700">Race Timers</h2>
        <button
          onClick={addTimer}
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-transform hover:scale-105 w-full sm:w-auto"
        >
          Add Timer
        </button>
      </div>
      <p className="text-gray-600 mb-8 text-center max-w-2xl">Manage multiple timers at once, ideal for races, competitions, or tracking several events simultaneously. Click "Add Timer" to create a new independent stopwatch. Each timer can be started, paused, and reset on its own.</p>
      {timers.length === 0 ? (
        <div className="text-center text-gray-500 py-16">
          <p className="text-xl">No timers running.</p>
          <p>Click "Add Timer" to get started!</p>
        </div>
      ) : (
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {timers.map((timer, index) => (
            <SingleRaceTimer 
              key={timer.id} 
              id={timer.id}
              index={index + 1} 
              onRemove={removeTimer} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default RaceTimersView;