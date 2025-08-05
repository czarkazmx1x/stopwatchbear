import React, { useState, useMemo } from 'react';
import { BackArrowIcon, ChristmasTreeIcon, NewYearIcon, HalloweenPumpkinIcon } from './icons';
import HolidayCountdown, { Holiday } from './HolidayCountdown';

interface HolidayTimersViewProps {
  onBack: () => void;
}

const getNextHolidayDate = (month: number, day: number): Date => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const holidayDate = new Date(currentYear, month - 1, day);

    if (now.getTime() > holidayDate.getTime()) {
        holidayDate.setFullYear(currentYear + 1);
    }
    return holidayDate;
};

const HolidayTimersView: React.FC<HolidayTimersViewProps> = ({ onBack }) => {
    const [selectedHoliday, setSelectedHoliday] = useState<Holiday | null>(null);

    const holidays = useMemo((): Holiday[] => [
        { 
            name: "Christmas", 
            date: getNextHolidayDate(12, 25), 
            theme: 'christmas', 
            Icon: ({className}) => <ChristmasTreeIcon className={className} />,
            cardBg: 'from-red-600 to-red-800',
        },
        { 
            name: "New Year's Day", 
            date: getNextHolidayDate(1, 1), 
            theme: 'new_year', 
            Icon: ({className}) => <NewYearIcon className={className} />,
            cardBg: 'from-blue-700 to-blue-900',
        },
        { 
            name: "Halloween", 
            date: getNextHolidayDate(10, 31), 
            theme: 'halloween',
            Icon: ({className}) => <HalloweenPumpkinIcon className={className} />,
            cardBg: 'from-orange-500 to-yellow-600',
        },
    ], []);

    if (selectedHoliday) {
        return <HolidayCountdown holiday={selectedHoliday} onBack={() => setSelectedHoliday(null)} />;
    }

    return (
        <div className="flex flex-col items-center bg-white p-6 md:p-8 rounded-lg shadow-xl border border-gray-200 w-full max-w-4xl mx-auto">
            <button onClick={onBack} className="self-start flex items-center text-blue-600 hover:text-blue-800 mb-6 font-semibold">
                <BackArrowIcon className="w-5 h-5 mr-2" />
                Back to Home
            </button>
            <h2 className="text-4xl font-bold text-gray-700 mb-4">Holiday Timers</h2>
            <p className="text-gray-600 mb-8 text-center max-w-2xl">Countdown to your favorite holidays! Select a holiday below to see how much time is left until the big day.</p>
            <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6">
                {holidays.map((holiday) => (
                    <button
                        key={holiday.name}
                        onClick={() => setSelectedHoliday(holiday)}
                        className={`group relative flex flex-col items-center justify-center p-8 bg-gradient-to-br ${holiday.cardBg} text-white rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden`}
                    >
                        <div className="absolute -bottom-4 -right-4 text-white/10">
                             <holiday.Icon className="w-28 h-28 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" />
                        </div>
                        <div className="relative z-10 text-left w-full">
                            <holiday.Icon className="w-12 h-12 mb-3" />
                            <h3 className="text-2xl font-bold">{holiday.name}</h3>
                            <p className="text-sm opacity-80">{holiday.date.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default HolidayTimersView;