import React, { useState, useCallback } from 'react';
import { BackArrowIcon, PlusIcon } from './icons';
import { Timezone } from '../helpers/timezones';
import SingleWorldClock from './SingleWorldClock';
import AddClockModal from './AddClockModal';

interface WorldClockViewProps {
  onBack: () => void;
}

const WorldClockView: React.FC<WorldClockViewProps> = ({ onBack }) => {
  const [clocks, setClocks] = useState<Timezone[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const addClock = useCallback((newClock: Timezone) => {
    if (!clocks.find(c => c.tz === newClock.tz)) {
      setClocks(prev => [...prev, newClock].sort((a, b) => a.city.localeCompare(b.city)));
    }
  }, [clocks]);

  const removeClock = useCallback((tzToRemove: string) => {
    setClocks(prev => prev.filter(c => c.tz !== tzToRemove));
  }, []);

  return (
    <>
      <div className="flex flex-col items-center bg-white p-6 md:p-8 rounded-lg shadow-xl border border-gray-200 w-full max-w-6xl mx-auto">
        <button onClick={onBack} className="self-start flex items-center text-blue-600 hover:text-blue-800 mb-6 font-semibold">
          <BackArrowIcon className="w-5 h-5 mr-2" />
          Back to Clocks
        </button>
        <div className="w-full flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
          <h2 className="text-4xl font-bold text-gray-700">World Clock</h2>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-purple-500 hover:bg-purple-600 text-white font-bold py-2 px-4 rounded-lg shadow-md transition-transform hover:scale-105 flex items-center gap-2 w-full sm:w-auto"
            aria-label="Add a new world clock"
          >
            <PlusIcon className="w-6 h-6" />
            Add Clock
          </button>
        </div>
        <p className="text-gray-600 mb-8 text-center max-w-3xl">Keep track of the time in different cities around the world. Click "Add Clock" to search for and add a city to your dashboard. This is perfect for coordinating with international teams, friends, or family.</p>

        {clocks.length === 0 ? (
          <div className="text-center text-gray-500 py-24 bg-gray-50 w-full rounded-lg">
            <p className="text-2xl mb-2">Your dashboard is empty.</p>
            <p>Click "Add Clock" to start tracking timezones!</p>
          </div>
        ) : (
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {clocks.map(clock => (
              <SingleWorldClock key={clock.tz} timezone={clock} onRemove={removeClock} />
            ))}
          </div>
        )}
      </div>
      <AddClockModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddClock={addClock}
        existingClocks={clocks}
      />
    </>
  );
};

export default WorldClockView;