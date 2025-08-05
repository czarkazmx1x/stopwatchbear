import React, { useState } from 'react';
import { FestiveBorder } from './icons';
import GroupControlPanel from './GroupControlPanel';

interface GroupDisplayProps {
    groups: string[][];
    onBackToSettings: () => void;
    onShowAll: () => void;
}

const GroupDisplay: React.FC<GroupDisplayProps> = ({ groups, onBackToSettings, onShowAll }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const handleNext = () => {
        setCurrentIndex(prev => (prev < groups.length - 1 ? prev + 1 : prev));
    };

    const handleBack = () => {
        setCurrentIndex(prev => (prev > 0 ? prev - 1 : prev));
    };
    
    const currentGroup = groups[currentIndex] || [];

    return (
        <div className="flex flex-col items-center w-full">
            <div className="relative w-full max-w-4xl aspect-[4/3] bg-yellow-300 p-8 sm:p-12 border-4 border-gray-800 rounded-lg shadow-2xl flex flex-col justify-start items-center">
                <FestiveBorder />
                <div className="relative z-10 text-center w-full overflow-y-auto">
                    <h2 className="text-5xl sm:text-6xl font-bold text-black mb-6">Group {currentIndex + 1}:</h2>
                    <ul className="space-y-2">
                        {currentGroup.map((name, index) => (
                            <li key={index} className="text-4xl sm:text-5xl text-black">
                                {name}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <GroupControlPanel
                currentIndex={currentIndex}
                totalGroups={groups.length}
                onNext={handleNext}
                onBack={handleBack}
                onShowAll={onShowAll}
                onBackToSettings={onBackToSettings}
            />
        </div>
    );
};

export default GroupDisplay;