import React, { useState, useEffect, useMemo } from 'react';
import { useCountdown } from '../hooks/useCountdown';
import { formatTime } from '../helpers/time';
import { PlayIcon, PauseIcon, ResetIcon, BackArrowIcon } from './icons';

interface CountdownProps {
    onBack: () => void;
}

const Countdown: React.FC<CountdownProps> = ({ onBack }) => {
  const [inputMinutes, setInputMinutes] = useState('05');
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

  const handleInputChange = (setter: React.Dispatch<React.SetStateAction<string>>, value: string) => {
    const numericValue = value.replace(/[^0-9]/g, '');
    setter(numericValue.slice(-2));
  };

  const handleFocus = (event: React.FocusEvent<HTMLInputElement>) => {
    event.target.select();
  };

  return (
    <div className="flex flex-col items-center bg-white p-8 rounded-lg shadow-xl border border-gray-200 w-full max-w-2xl mx-auto">
        <button onClick={onBack} className="self-start flex items-center text-blue-600 hover:text-blue-800 mb-6 font-semibold">
          <BackArrowIcon className="w-5 h-5 mr-2" />
          Back to Home
       </button>
       <h2 className="text-4xl font-bold text-gray-700 mb-4">Countdown</h2>
       <p className="text-gray-600 mb-8 text-center max-w-lg">Set a timer for any duration. Enter your desired minutes and seconds, then press 'Start'. The timer will count down to zero. Use 'Pause' to stop temporarily and 'Reset' to return to your initial set time.</p>

      {showInputs ? (
        <div className="flex items-center justify-center font-mono text-8xl tracking-tight text-gray-800 mb-8 w-full">
          <input 
            type="text" 
            value={inputMinutes.padStart(2, '0')}
            onFocus={handleFocus}
            onChange={(e) => handleInputChange(setInputMinutes, e.target.value)}
            className="w-36 bg-gray-200 text-center rounded-lg outline-none focus:ring-4 focus:ring-blue-400 shadow-inner p-2"
            aria-label="Set countdown minutes"
          />
          <span className="mx-4">:</span>
          <input 
            type="text" 
            value={inputSeconds.padStart(2, '0')}
            onFocus={handleFocus}
            onChange={(e) => handleInputChange(setInputSeconds, e.target.value)}
            className="w-36 bg-gray-200 text-center rounded-lg outline-none focus:ring-4 focus:ring-blue-400 shadow-inner p-2"
            aria-label="Set countdown seconds"
          />
        </div>
      ) : (
        <div className="font-mono text-8xl tracking-tight bg-gray-200 text-gray-800 p-6 rounded-lg w-full text-center shadow-inner mb-8">
          {formatTime(time)}
        </div>
      )}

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

export default Countdown;