import React from 'react';
import { useDateCountdown } from '../hooks/useDateCountdown';
import { BackArrowIcon } from './icons';

export interface Holiday {
    name: string;
    date: Date;
    theme: 'christmas' | 'new_year' | 'halloween';
    Icon: React.FC<{ className?: string }>;
    cardBg: string;
}

interface HolidayCountdownProps {
    holiday: Holiday;
    onBack: () => void;
}

const CountdownUnit: React.FC<{ value: number, label: string }> = ({ value, label }) => (
    <div className="flex flex-col items-center p-4 bg-white/10 rounded-xl min-w-[70px] sm:min-w-[100px] md:min-w-[150px] backdrop-blur-sm border border-white/20 shadow-lg">
        <span className="text-4xl sm:text-7xl md:text-8xl font-bold tracking-tight">
            {String(value).padStart(2, '0')}
        </span>
        <span className="text-xs sm:text-base md:text-lg uppercase tracking-wider opacity-80">{label}</span>
    </div>
);

const HolidayCountdown: React.FC<HolidayCountdownProps> = ({ holiday, onBack }) => {
    const { days, hours, minutes, seconds, hasEnded } = useDateCountdown(holiday.date);

    const themeStyles = {
        christmas: 'bg-gradient-to-b from-blue-800 to-gray-900 text-white',
        new_year: 'bg-gradient-to-b from-black to-gray-800 text-yellow-300',
        halloween: 'bg-gradient-to-b from-orange-600 to-black text-white',
    };

    const AnimatedBackground = () => {
        if (holiday.theme === 'christmas') {
            return (
                <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
                    {[...Array(50)].map((_, i) => (
                        <div key={i} className="snowflake" style={{ 
                            left: `${Math.random() * 100}vw`,
                            animationDuration: `${Math.random() * 10 + 5}s`,
                            animationDelay: `${Math.random() * 5}s`,
                            transform: `scale(${Math.random() * 0.5 + 0.5})`,
                        }}></div>
                    ))}
                </div>
            );
        }
         if (holiday.theme === 'new_year') {
            return (
                <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
                    {[...Array(30)].map((_, i) => (
                        <div key={i} className="confetti" style={{ 
                            left: `${Math.random() * 100}vw`,
                            animationDuration: `${Math.random() * 5 + 3}s`,
                            animationDelay: `${Math.random() * 5}s`,
                            backgroundColor: ['#fde047', '#facc15', '#eab308'][Math.floor(Math.random() * 3)],
                        }}></div>
                    ))}
                </div>
            );
        }
        return null;
    };
    
    return (
        <div className={`fixed inset-0 flex flex-col items-center justify-center p-4 transition-colors duration-500 ${themeStyles[holiday.theme]}`}>
            <AnimatedBackground />
            <style>{`
                .snowflake { position: absolute; top: -20px; width: 10px; height: 10px; background: white; border-radius: 50%; animation-name: snowfall; animation-timing-function: linear; animation-iteration-count: infinite; }
                @keyframes snowfall { from { transform: translateY(0); } to { transform: translateY(105vh); } }
                
                .confetti { position: absolute; top: -20px; width: 8px; height: 15px; opacity: 0.8; animation-name: confetti-fall; animation-timing-function: linear; animation-iteration-count: infinite; }
                @keyframes confetti-fall { 
                    from { transform: translateY(0) rotate(0deg); } 
                    to { transform: translateY(105vh) rotate(720deg); } 
                }
            `}</style>
            
            <button onClick={onBack} className="absolute top-6 left-6 flex items-center gap-2 text-white/80 hover:text-white transition-colors z-20">
                <BackArrowIcon className="w-6 h-6" />
                <span className="font-semibold">Back to Holidays</span>
            </button>
            
            <div className="relative z-10 flex flex-col items-center text-center">
                {hasEnded ? (
                    <>
                        <holiday.Icon className="w-24 h-24 mb-4" />
                        <h1 className="text-5xl md:text-7xl font-bold drop-shadow-lg">Happy {holiday.name}!</h1>
                    </>
                ) : (
                    <>
                        <h1 className="text-3xl md:text-5xl font-bold mb-2 drop-shadow-md">Countdown to {holiday.name}</h1>
                        <p className="text-lg md:text-xl opacity-80 mb-8">{holiday.date.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                        
                        <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
                            <CountdownUnit value={days} label="Days" />
                            <CountdownUnit value={hours} label="Hours" />
                            <CountdownUnit value={minutes} label="Minutes" />
                            <CountdownUnit value={seconds} label="Seconds" />
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default HolidayCountdown;