import React, { useState } from 'react';
import { BackArrowIcon, TimerIcon } from './icons';
import VisualCountdown from './VisualCountdown';

interface ClassroomTimersViewProps {
  onBack: () => void;
}

type SelectedTimer = null | 'visual';

const ClassroomTimersView: React.FC<ClassroomTimersViewProps> = ({ onBack }) => {
  const [selectedTimer, setSelectedTimer] = useState<SelectedTimer>(null);

  if (selectedTimer === 'visual') {
    return <VisualCountdown onBack={() => setSelectedTimer(null)} />;
  }

  return (
    <div className="flex flex-col items-center bg-white p-6 md:p-8 rounded-lg shadow-xl border border-gray-200 w-full max-w-4xl mx-auto">
      <button onClick={onBack} className="self-start flex items-center text-blue-600 hover:text-blue-800 mb-6 font-semibold">
        <BackArrowIcon className="w-5 h-5 mr-2" />
        Back to Home
      </button>
      <h2 className="text-4xl font-bold text-gray-700 mb-8">Classroom Timers</h2>
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <button
          onClick={() => setSelectedTimer('visual')}
          className="flex flex-col items-center justify-center p-6 bg-gray-50 hover:bg-blue-100 border-2 border-gray-200 hover:border-blue-400 rounded-lg shadow-md transition-all duration-200 transform hover:scale-105"
          aria-label="Select Visual Countdown Timer"
        >
          <TimerIcon className="w-16 h-16 text-blue-500 mb-3" />
          <span className="text-xl font-semibold text-gray-800">Visual Countdown</span>
        </button>
        {/* Other classroom timers can be added here as new cards */}
      </div>
    </div>
  );
};

export default ClassroomTimersView;
