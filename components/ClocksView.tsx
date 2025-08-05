import React, { useState } from 'react';
import { BackArrowIcon, AnalogClockIcon, DigitalClockIcon, WorldIcon } from './icons';
import AnalogClock from './AnalogClock';
import DigitalClock from './DigitalClock';
import WorldClockView from './WorldClockView';

interface ClocksViewProps {
  onBack: () => void;
}

type SelectedClock = null | 'analog' | 'digital' | 'world';

const ClocksView: React.FC<ClocksViewProps> = ({ onBack }) => {
  const [selectedClock, setSelectedClock] = useState<SelectedClock>(null);

  if (selectedClock === 'analog') {
    return <AnalogClock onBack={() => setSelectedClock(null)} />;
  }

  if (selectedClock === 'digital') {
    return <DigitalClock onBack={() => setSelectedClock(null)} />;
  }

  if (selectedClock === 'world') {
    return <WorldClockView onBack={() => setSelectedClock(null)} />;
  }

  return (
    <div className="flex flex-col items-center bg-white p-6 md:p-8 rounded-lg shadow-xl border border-gray-200 w-full max-w-4xl mx-auto">
      <button onClick={onBack} className="self-start flex items-center text-blue-600 hover:text-blue-800 mb-6 font-semibold">
        <BackArrowIcon className="w-5 h-5 mr-2" />
        Back to Home
      </button>
      <h2 className="text-4xl font-bold text-gray-700 mb-8">Clocks</h2>
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <button
          onClick={() => setSelectedClock('analog')}
          className="flex flex-col items-center justify-center p-6 bg-gray-50 hover:bg-blue-100 border-2 border-gray-200 hover:border-blue-400 rounded-lg shadow-md transition-all duration-200 transform hover:scale-105"
          aria-label="Select Analog Clock"
        >
          <div className="w-24 h-24 mb-3">
            <AnalogClockIcon />
          </div>
          <span className="text-xl font-semibold text-gray-800">Analog Clock</span>
        </button>
        <button
          onClick={() => setSelectedClock('digital')}
          className="flex flex-col items-center justify-center p-6 bg-gray-50 hover:bg-green-100 border-2 border-gray-200 hover:border-green-400 rounded-lg shadow-md transition-all duration-200 transform hover:scale-105"
          aria-label="Select Digital Clock"
        >
          <div className="w-24 h-24 flex items-center justify-center mb-3">
            <DigitalClockIcon className="w-24 h-auto" />
          </div>
          <span className="text-xl font-semibold text-gray-800">Digital Clock</span>
        </button>
        <button
          onClick={() => setSelectedClock('world')}
          className="flex flex-col items-center justify-center p-6 bg-gray-50 hover:bg-purple-100 border-2 border-gray-200 hover:border-purple-400 rounded-lg shadow-md transition-all duration-200 transform hover:scale-105"
          aria-label="Select World Clock"
        >
          <div className="w-24 h-24 flex items-center justify-center mb-3 text-purple-500">
            <WorldIcon className="w-24 h-24" />
          </div>
          <span className="text-xl font-semibold text-gray-800">World Clock</span>
        </button>
      </div>
    </div>
  );
};

export default ClocksView;