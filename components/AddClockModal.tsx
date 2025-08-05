import React, { useState, useMemo } from 'react';
import { Timezone, timezones } from '../helpers/timezones';
import { CloseIcon, PlusIcon } from './icons';

interface AddClockModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddClock: (timezone: Timezone) => void;
  existingClocks: Timezone[];
}

const AddClockModal: React.FC<AddClockModalProps> = ({ isOpen, onClose, onAddClock, existingClocks }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTimezones = useMemo(() => {
    return timezones.filter(tz => 
      tz.city.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const existingTzSet = useMemo(() => new Set(existingClocks.map(c => c.tz)), [existingClocks]);

  if (!isOpen) return null;

  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-clock-heading"
    >
      <div 
        className="bg-white rounded-lg shadow-2xl w-full max-w-md flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <header className="flex justify-between items-center p-4 border-b">
          <h2 id="add-clock-heading" className="text-2xl font-bold text-gray-800">Add a City Clock</h2>
          <button onClick={onClose} aria-label="Close modal" className="text-gray-500 hover:text-gray-800">
            <CloseIcon className="w-7 h-7" />
          </button>
        </header>
        
        <div className="p-4">
          <input
            type="text"
            placeholder="Search for a city..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg shadow-inner focus:ring-2 focus:ring-purple-400"
            aria-label="Search for a city to add"
          />
        </div>

        <ul className="overflow-y-auto max-h-80 p-4 pt-0">
          {filteredTimezones.map(tz => {
            const isAdded = existingTzSet.has(tz.tz);
            return (
              <li key={tz.tz} className="flex justify-between items-center py-2 border-b last:border-b-0">
                <span className={`text-lg ${isAdded ? 'text-gray-400' : 'text-gray-700'}`}>{tz.city}</span>
                <button
                  onClick={() => onAddClock(tz)}
                  disabled={isAdded}
                  className="px-4 py-1 rounded-lg text-white font-semibold flex items-center gap-1 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed bg-purple-500 hover:bg-purple-600"
                  aria-label={`Add ${tz.city} clock`}
                >
                  <PlusIcon className="w-5 h-5" />
                  {isAdded ? 'Added' : 'Add'}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default AddClockModal;