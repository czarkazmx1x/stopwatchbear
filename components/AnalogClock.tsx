import React, { useState, useEffect } from 'react';
import { BackArrowIcon } from './icons';

const AnalogClock: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timerId = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timerId);
    }, []);

    const seconds = time.getSeconds();
    const minutes = time.getMinutes();
    const hours = time.getHours();

    const secondHandAngle = seconds * 6;
    const minuteHandAngle = minutes * 6 + seconds * 0.1;
    const hourHandAngle = (hours % 12) * 30 + minutes * 0.5;

    return (
        <div className="flex flex-col items-center bg-white p-6 md:p-8 rounded-lg shadow-xl border border-gray-200 w-full max-w-2xl mx-auto">
            <button onClick={onBack} className="self-start flex items-center text-blue-600 hover:text-blue-800 mb-6 font-semibold">
                <BackArrowIcon className="w-5 h-5 mr-2" />
                Back to Clocks
            </button>
            <h2 className="text-4xl font-bold text-gray-700 mb-4">Analog Clock</h2>
            <p className="text-gray-600 mb-8 text-center max-w-lg">A classic analog clock face showing the current local time. This timeless design features hour, minute, and second hands for a traditional time-telling experience.</p>
            <div className="w-80 h-80">
                <svg viewBox="0 0 200 200" className="w-full h-full">
                    <g>
                        <circle cx="100" cy="100" r="95" fill="#f0f0f0" stroke="#333" strokeWidth="4" />
                        {/* Hour markers */}
                        {[...Array(12)].map((_, i) => (
                            <line key={i} x1="100" y1="10" x2="100" y2="20" stroke="#333" strokeWidth={i % 3 === 0 ? 4 : 2} transform={`rotate(${i * 30}, 100, 100)`} />
                        ))}
                        {/* Hour Hand */}
                        <line x1="100" y1="100" x2="100" y2="60" stroke="#333" strokeWidth="6" strokeLinecap="round" transform={`rotate(${hourHandAngle}, 100, 100)`} />
                        {/* Minute Hand */}
                        <line x1="100" y1="100" x2="100" y2="30" stroke="#555" strokeWidth="4" strokeLinecap="round" transform={`rotate(${minuteHandAngle}, 100, 100)`} />
                        {/* Second Hand */}
                        <line x1="100" y1="110" x2="100" y2="25" stroke="#ff0000" strokeWidth="2" strokeLinecap="round" transform={`rotate(${secondHandAngle}, 100, 100)`} />
                        {/* Center dot */}
                        <circle cx="100" cy="100" r="5" fill="#ff0000" stroke="#333" strokeWidth="1" />
                    </g>
                </svg>
            </div>
        </div>
    );
};

export default AnalogClock;