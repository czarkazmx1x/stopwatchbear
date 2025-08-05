import React, { useState, useEffect } from 'react';
import { Timezone } from '../helpers/timezones';
import { CloseIcon } from './icons';

interface SingleWorldClockProps {
  timezone: Timezone;
  onRemove: (tz: string) => void;
}

const SingleWorldClock: React.FC<SingleWorldClockProps> = ({ timezone, onRemove }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);

  const timeString = currentTime.toLocaleTimeString('en-US', {
    timeZone: timezone.tz,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  const dateString = currentTime.toLocaleDateString('en-US', {
    timeZone: timezone.tz,
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="bg-gray-50 border border-gray-300 rounded-lg shadow-lg p-4 flex flex-col relative transition-transform hover:scale-105 hover:shadow-xl hover:z-10">
      <button
        onClick={() => onRemove(timezone.tz)}
        className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition-colors"
        aria-label={`Remove ${timezone.city} clock`}
      >
        <CloseIcon className="w-6 h-6" />
      </button>
      
      <div className="flex-grow">
        <h3 className="text-2xl font-bold text-gray-800 truncate pr-6">{timezone.city}</h3>
        <p className="text-sm text-gray-500">{dateString}</p>
      </div>

      <div className="font-mono text-5xl text-center bg-gray-800 text-purple-400 p-3 mt-4 rounded-md shadow-inner">
        {timeString}
      </div>
    </div>
  );
};

export default SingleWorldClock;