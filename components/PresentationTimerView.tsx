import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useCountdown } from '../hooks/useCountdown';
import { useStopwatch } from '../hooks/useStopwatch';
import { BackArrowIcon, PlayIcon, PauseIcon, SettingsIcon } from './icons';

interface PresentationTimerViewProps {
  onBack: () => void;
}

const formatToMinutesSeconds = (timeInMs: number): string => {
    const totalSeconds = Math.ceil(Math.abs(timeInMs) / 1000);
    const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
    const seconds = (totalSeconds % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
};

const TimerSettings = ({ onStart, onBack }: { onStart: (durationMs: number) => void; onBack: () => void; }) => {
    const [minutes, setMinutes] = useState('15');
    const [seconds, setSeconds] = useState('00');
    const [activePreset, setActivePreset] = useState<number | null>(15);

    const handlePreset = (mins: number) => {
        setMinutes(String(mins).padStart(2, '0'));
        setSeconds('00');
        setActivePreset(mins);
    };

    const handleStartClick = () => {
        const totalMs = ((parseInt(minutes, 10) || 0) * 60 + (parseInt(seconds, 10) || 0)) * 1000;
        if (totalMs > 0) {
            onStart(totalMs);
        }
    };
    
    const handleInputChange = (setter: React.Dispatch<React.SetStateAction<string>>, value: string) => {
      const numericValue = value.replace(/[^0-9]/g, '');
      setter(numericValue.slice(0, 2));
      setActivePreset(null);
    };

    return (
        <div className="flex flex-col bg-white p-6 md:p-8 rounded-lg shadow-xl border border-gray-200 w-full max-w-2xl mx-auto">
             <button onClick={onBack} className="self-start flex items-center text-blue-600 hover:text-blue-800 mb-6 font-semibold">
                <BackArrowIcon className="w-5 h-5 mr-2" />
                Back to Home
            </button>
            <div className="w-full flex flex-col items-center">
                <h2 className="text-4xl font-bold text-gray-700 mb-4">Presentation Timer</h2>
                <p className="text-gray-600 mb-8 text-center">Set a total time for your presentation. The screen will change color to alert you as you approach the end. Designed for a full-screen experience.</p>

                <div className="bg-gray-100 p-6 rounded-lg w-full border border-gray-200 mb-6">
                    <div className="flex items-center justify-center font-mono text-7xl text-gray-800">
                        <input
                            type="text"
                            value={minutes.padStart(2, '0')}
                            onChange={(e) => handleInputChange(setMinutes, e.target.value)}
                            className="w-28 bg-white text-center rounded-lg outline-none focus:ring-4 focus:ring-blue-400 shadow-inner p-2"
                            aria-label="Set presentation minutes"
                            maxLength={2}
                            onFocus={e => e.target.select()}
                        />
                        <span className="mx-4">:</span>
                        <input
                            type="text"
                            value={seconds.padStart(2, '0')}
                            onChange={(e) => handleInputChange(setSeconds, e.target.value)}
                            className="w-28 bg-white text-center rounded-lg outline-none focus:ring-4 focus:ring-blue-400 shadow-inner p-2"
                            aria-label="Set presentation seconds"
                            maxLength={2}
                            onFocus={e => e.target.select()}
                        />
                    </div>
                </div>

                <div className="bg-gray-100 p-4 rounded-lg w-full border border-gray-200 mb-8">
                    <p className="text-center font-semibold text-gray-700 mb-3">Or choose a preset:</p>
                    <div className="flex justify-center flex-wrap gap-3">
                        {[5, 10, 15, 20, 30, 45].map(p => (
                            <button 
                                key={p} 
                                onClick={() => handlePreset(p)} 
                                className={`font-semibold py-2 px-5 rounded-lg transition-all transform hover:scale-105 border ${
                                    activePreset === p 
                                        ? 'bg-blue-600 text-white border-blue-800 shadow-md scale-105' 
                                        : 'bg-white hover:bg-blue-100 text-gray-800 border-gray-300'
                                }`}
                            >
                                {p} min
                            </button>
                        ))}
                    </div>
                </div>

                <button onClick={handleStartClick} className="w-full max-w-xs bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-lg text-2xl transition-transform hover:scale-105 shadow-lg">
                    Start Presentation
                </button>
            </div>
        </div>
    );
};

const PresentationTimerView: React.FC<PresentationTimerViewProps> = ({ onBack }) => {
    const [view, setView] = useState<'settings' | 'timer'>('settings');
    const [totalDuration, setTotalDuration] = useState(0);
    
    const countdown = useCountdown(totalDuration);
    const overtime = useStopwatch();
    
    const isOvertime = overtime.isRunning || overtime.time > 0;
    const isRunning = countdown.isRunning || overtime.isRunning;
    
    useEffect(() => {
        if (countdown.time <= 0 && countdown.isRunning) {
            countdown.stop();
            if (!overtime.isRunning) {
                overtime.start();
            }
        }
    }, [countdown, overtime]);

    const handleStart = (durationMs: number) => {
        setTotalDuration(durationMs);
        countdown.setDuration(durationMs);
        setView('timer');
        countdown.start();
    };

    const handleReset = useCallback(() => {
        countdown.reset();
        overtime.reset();
        setView('settings');
    }, [countdown, overtime]);
    
    const handlePause = () => {
        if (countdown.isRunning) countdown.stop();
        if (overtime.isRunning) overtime.stop();
    };
    
    const handleResume = () => {
        if (isOvertime) {
            overtime.start();
        } else {
            countdown.start();
        }
    };
    
    const timeRemainingPercent = totalDuration > 0 ? (countdown.time / totalDuration) * 100 : 0;
    
    const bgColor = useMemo(() => {
        if (isOvertime) return 'bg-red-800 animate-pulse-fast';
        if (timeRemainingPercent <= 5) return 'bg-red-600';
        if (timeRemainingPercent <= 20) return 'bg-yellow-500';
        return 'bg-blue-700';
    }, [isOvertime, timeRemainingPercent]);
    
    const progressPercent = isOvertime ? 100 : (100 - timeRemainingPercent);
    const progressBarColor = isOvertime ? 'bg-red-400' : 'bg-green-400';
    
    if (view === 'settings') {
        return <TimerSettings onStart={handleStart} onBack={onBack} />;
    }
    
    return (
        <div className={`fixed inset-0 flex flex-col items-center justify-between p-4 sm:p-8 transition-colors duration-500 text-white ${bgColor}`}>
            <div className="w-full max-w-6xl">
                 <div className="h-4 bg-black/20 rounded-full overflow-hidden">
                    <div 
                        className={`h-full ${progressBarColor} transition-width duration-500`} 
                        style={{ width: `${progressPercent}%`}}
                    ></div>
                </div>
                <div className="text-center text-2xl sm:text-3xl font-semibold opacity-80 mt-4">
                    {formatToMinutesSeconds(isOvertime ? totalDuration + overtime.time : countdown.time)} / {formatToMinutesSeconds(totalDuration)}
                </div>
            </div>
            
            <div className="font-mono text-[12rem] sm:text-[18rem] md:text-[24rem] lg:text-[28rem] leading-none font-bold select-none text-center -mt-16">
                {isOvertime && <span className="opacity-80">-</span>}
                {formatToMinutesSeconds(isOvertime ? overtime.time : countdown.time)}
            </div>

            <div className="w-full flex justify-center items-center">
                 <button
                    onClick={isRunning ? handlePause : handleResume}
                    aria-label={isRunning ? 'Pause timer' : 'Resume timer'}
                    className="w-32 h-32 sm:w-40 sm:h-40 rounded-full flex items-center justify-center bg-white/20 hover:bg-white/30 transition-colors backdrop-blur-sm"
                >
                    {isRunning ? <PauseIcon className="w-16 h-16 sm:w-20 sm:h-20" /> : <PlayIcon className="w-16 h-16 sm:w-20 sm:h-20 pl-3 sm:pl-4" />}
                </button>

                <button onClick={handleReset} className="absolute bottom-8 right-8 flex flex-col items-center gap-2 opacity-80 hover:opacity-100 transition-opacity">
                    <SettingsIcon className="w-10 h-10 sm:w-12 sm:h-12" />
                    <span className="font-semibold">Settings</span>
                </button>
            </div>
             <style>{`
                .animate-pulse-fast {
                    animation: pulse-fast 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
                }
                @keyframes pulse-fast {
                    0%, 100% { opacity: 1; }
                    50% { opacity: .8; }
                }
                .transition-width {
                    transition-property: width;
                }
            `}</style>
        </div>
    );
};

export default PresentationTimerView;