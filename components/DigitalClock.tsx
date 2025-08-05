import React, { useState, useEffect } from 'react';
import { BackArrowIcon } from './icons';

const DigitalClock: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timerId = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timerId);
    }, []);

    const formatWithLeadingZero = (num: number) => num.toString().padStart(2, '0');

    const hours = time.getHours();
    const isAm = hours < 12;
    const displayHours = hours % 12 === 0 ? 12 : hours % 12;

    return (
        <div className="flex flex-col items-center bg-white p-6 md:p-8 rounded-lg shadow-xl border border-gray-200 w-full max-w-2xl mx-auto">
            <button onClick={onBack} className="self-start flex items-center text-blue-600 hover:text-blue-800 mb-6 font-semibold">
                <BackArrowIcon className="w-5 h-5 mr-2" />
                Back to Clocks
            </button>
            <h2 className="text-4xl font-bold text-gray-700 mb-4">Digital Clock</h2>
            <p className="text-gray-600 mb-8 text-center max-w-lg">A clear and easy-to-read digital clock displaying the current local time in a large format. Includes AM/PM indicator for clarity. Perfect for a quick and precise time check.</p>
            <div className="font-mono text-8xl tracking-tighter bg-gray-800 text-green-400 p-6 rounded-lg w-full text-center shadow-inner flex justify-center items-baseline">
                <span>{formatWithLeadingZero(displayHours)}</span>
                <span className="animate-pulse opacity-80">:</span>
                <span>{formatWithLeadingZero(time.getMinutes())}</span>
                <span className="animate-pulse opacity-80">:</span>
                <span>{formatWithLeadingZero(time.getSeconds())}</span>
                <span className="text-4xl ml-4 font-sans font-bold">{isAm ? 'AM' : 'PM'}</span>
            </div>
        </div>
    );
};

export default DigitalClock;