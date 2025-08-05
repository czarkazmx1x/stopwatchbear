import React, { useState, useEffect, useMemo } from 'react';
import { useCountdown } from '../hooks/useCountdown';
import { PlayIcon, PauseIcon, ResetIcon, BackArrowIcon } from './icons';

interface VisualCountdownProps {
  onBack: () => void;
}

const CIRCLE_RADIUS = 150;
const CIRCLE_STROKE_WIDTH = 25;
const SVG_SIZE = (CIRCLE_RADIUS + CIRCLE_STROKE_WIDTH) * 2;
const CIRCUMFERENCE = 2 * Math.PI * CIRCLE_RADIUS;

const VisualCountdown: React.FC<VisualCountdownProps> = ({ onBack }) => {
  const [inputMinutes, setInputMinutes] = useState('01');
  const [inputSeconds, setInputSeconds] = useState('00');

  const initialTime = useMemo(() => {
    const minutes = parseInt(inputMinutes, 10) || 0;
    const seconds = parseInt(inputSeconds, 10) || 0;
    return (minutes * 60 + seconds) * 1000;
  }, [inputMinutes, inputSeconds]);

  const { time, isRunning, start, stop, reset, setDuration } = useCountdown(initialTime);

  useEffect(() => {
    if (!isRunning) {
      setDuration(initialTime);
    }
  }, [initialTime, isRunning, setDuration]);

  const showInputs = !isRunning && time === initialTime;
  const progress = initialTime > 0 ? time / initialTime : 0;
  const strokeDashoffset = CIRCUMFERENCE * (1 - progress);

  const formatDisplayTime = (timeInMs: number): string => {
    const totalSeconds = Math.ceil(timeInMs / 1000);
    const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
    const seconds = (totalSeconds % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  };

  const handleInputChange = (setter: React.Dispatch<React.SetStateAction<string>>, value: string) => {
    const numericValue = value.replace(/[^0-9]/g, '');
    setter(numericValue.slice(0, 2));
  };
  
  const handleFocus = (event: React.FocusEvent<HTMLInputElement>) => event.target.select();
  
  const getProgressColor = () => {
    if (time === 0 && !isRunning) return 'stroke-gray-300';
    if (progress <= 0.1) return 'stroke-red-500';
    if (progress <= 0.25) return 'stroke-yellow-500';
    return 'stroke-green-500';
  }

  return (
    <div className="flex flex-col items-center bg-white p-6 md:p-8 rounded-lg shadow-xl border border-gray-200 w-full max-w-2xl mx-auto">
      <button onClick={onBack} className="self-start flex items-center text-blue-600 hover:text-blue-800 mb-6 font-semibold">
        <BackArrowIcon className="w-5 h-5 mr-2" />
        Back to Classroom Timers
      </button>
      <h2 className="text-4xl font-bold text-gray-700 mb-4">Visual Countdown</h2>
      <p className="text-gray-600 mb-8 text-center max-w-lg">A visual timer that shows the passage of time with a colorful, shrinking circle. Great for kids, classrooms, and anyone who prefers a visual representation of time. Set your duration and watch the time tick away!</p>

      <div className="relative w-full max-w-sm aspect-square mb-8">
        <svg viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`} className="transform -rotate-90">
          <circle
            cx={SVG_SIZE / 2} cy={SVG_SIZE / 2} r={CIRCLE_RADIUS}
            strokeWidth={CIRCLE_STROKE_WIDTH}
            className="stroke-gray-200 fill-none"
          />
          <circle
            cx={SVG_SIZE / 2} cy={SVG_SIZE / 2} r={CIRCLE_RADIUS}
            strokeWidth={CIRCLE_STROKE_WIDTH}
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className={`fill-none transition-stroke duration-500 ${getProgressColor()}`}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
        {showInputs ? (
             <div className="flex items-center justify-center font-mono text-7xl text-gray-800">
                <input 
                    type="text" 
                    value={inputMinutes.padStart(2, '0')}
                    onFocus={handleFocus}
                    onChange={(e) => handleInputChange(setInputMinutes, e.target.value)}
                    className="w-24 bg-transparent text-center outline-none focus:ring-2 focus:ring-blue-300 rounded-md"
                    aria-label="Set countdown minutes"
                    maxLength={2}
                />
                <span className="select-none">:</span>
                <input 
                    type="text" 
                    value={inputSeconds.padStart(2, '0')}
                    onFocus={handleFocus}
                    onChange={(e) => handleInputChange(setInputSeconds, e.target.value)}
                    className="w-24 bg-transparent text-center outline-none focus:ring-2 focus:ring-blue-300 rounded-md"
                    aria-label="Set countdown seconds"
                    maxLength={2}
                />
            </div>
        ) : (
             <span className="font-mono text-8xl tracking-tight text-gray-800 select-none">
                {formatDisplayTime(time)}
            </span>
        )}
        </div>
      </div>
      
      <div className="flex space-x-6">
        <button
          onClick={isRunning ? stop : start}
          disabled={time === 0 && !showInputs}
          aria-label={isRunning ? 'Pause countdown' : 'Start countdown'}
          className="w-32 h-32 rounded-full flex items-center justify-center text-white transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-offset-white active:scale-95 shadow-lg bg-green-500 hover:bg-green-600 focus:ring-green-400 disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          {isRunning ? <PauseIcon className="w-12 h-12" /> : <PlayIcon className="w-12 h-12 pl-2" />}
        </button>
        <button
          onClick={reset}
          disabled={showInputs && time === initialTime}
          aria-label="Reset countdown"
          className="w-32 h-32 rounded-full flex items-center justify-center text-white transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-offset-white active:scale-95 shadow-lg bg-red-500 hover:bg-red-600 focus:ring-red-400 disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          <ResetIcon className="w-12 h-12" />
        </button>
      </div>
    </div>
  );
};

export default VisualCountdown;