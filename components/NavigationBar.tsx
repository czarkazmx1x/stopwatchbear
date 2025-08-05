import React from 'react';
import { RunningIcon, AppleIcon, HolidayIcon, QuestionIcon, DiceIcon, PresentationIcon, GroupIcon, TimerIcon, TallyIcon } from './icons';
import { ViewType } from '../App';

interface TimerButtonProps {
    icon: React.ReactNode;
    text: string;
    bgColor: string;
    borderColor: string;
    onClick?: () => void;
}

const TimerButton: React.FC<TimerButtonProps> = ({ icon, text, bgColor, borderColor, onClick }) => (
    <button 
        onClick={onClick}
        disabled={!onClick}
        aria-disabled={!onClick}
        className={`flex items-center justify-center space-x-2 px-4 py-1 rounded-full border-2 ${borderColor} ${bgColor} text-gray-800 font-semibold shadow-md transition-transform hover:scale-105 ${!onClick ? 'opacity-60 cursor-not-allowed' : ''}`}
    >
        {icon}
        <span>{text}</span>
    </button>
);

interface NavigationBarProps {
    setView: (view: ViewType) => void;
}

const NavigationBar: React.FC<NavigationBarProps> = ({ setView }) => {
    const timers: Omit<TimerButtonProps, 'key'>[] = [
        { icon: <RunningIcon className="w-5 h-5 text-red-700" />, text: 'Race Timers', bgColor: 'bg-red-300', borderColor: 'border-red-500', onClick: () => setView('race-timers') },
        { icon: <AppleIcon className="w-5 h-5 text-green-700" />, text: 'Classroom Timers', bgColor: 'bg-green-300', borderColor: 'border-green-500', onClick: () => setView('classroom-timers') },
        { icon: <HolidayIcon className="w-5 h-5 text-purple-700" />, text: 'Holiday Timers', bgColor: 'bg-purple-300', borderColor: 'border-purple-500', onClick: () => setView('holiday-timers') },
        { icon: <QuestionIcon className="w-5 h-5 text-yellow-700" />, text: 'Random Name Pickers', bgColor: 'bg-yellow-300', borderColor: 'border-yellow-500', onClick: () => setView('random-name-picker') },
        { icon: <DiceIcon className="w-5 h-5 text-blue-700" />, text: 'Dice Roller', bgColor: 'bg-blue-300', borderColor: 'border-blue-500', onClick: () => setView('dice-roller') },
        { icon: <TimerIcon className="w-5 h-5 text-blue-700" />, text: 'Clocks', bgColor: 'bg-blue-300', borderColor: 'border-blue-500', onClick: () => setView('clocks') },
        { icon: <GroupIcon className="w-5 h-5 text-purple-700" />, text: 'Group Generators', bgColor: 'bg-purple-300', borderColor: 'border-purple-500', onClick: () => setView('group-generator') },
        { icon: <PresentationIcon className="w-5 h-5 text-orange-700" />, text: 'Presentation Timers', bgColor: 'bg-orange-300', borderColor: 'border-orange-500', onClick: () => setView('presentation-timer') },
        { icon: <TallyIcon className="w-5 h-5 text-green-700" />, text: 'Tally Counters', bgColor: 'bg-green-200', borderColor: 'border-green-400', onClick: () => setView('tally-counters') },
    ];

    return (
        <nav className="bg-white py-2 shadow-md">
            <div className="container mx-auto flex flex-wrap justify-center items-center gap-2 px-4">
                {timers.map((timer, index) => (
                    <TimerButton key={index} {...timer} />
                ))}
            </div>
        </nav>
    );
};

export default NavigationBar;