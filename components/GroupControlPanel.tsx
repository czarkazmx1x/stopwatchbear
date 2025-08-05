import React from 'react';
import { SettingsIcon, SoundIcon, ClipboardIcon, CsvIcon, SavedListsIcon, LeftArrowCircleIcon, RightArrowCircleIcon, DoubleArrowRightIcon } from './icons';

interface GroupControlPanelProps {
    currentIndex: number;
    totalGroups: number;
    onNext: () => void;
    onBack: () => void;
    onShowAll: () => void;
    onBackToSettings: () => void;
}

const ControlButton: React.FC<{ icon: React.ReactNode; text: string; smallText?: string; onClick?: () => void }> = 
({ icon, text, smallText, onClick }) => (
    <button onClick={onClick} disabled={!onClick} className="flex flex-col items-center text-white hover:text-yellow-300 disabled:opacity-50 disabled:hover:text-white transition-colors">
        {icon}
        <span className="text-sm font-semibold">{text}</span>
        {smallText && <span className="text-xs -mt-1">{smallText}</span>}
    </button>
);


const GroupControlPanel: React.FC<GroupControlPanelProps> = (props) => {
    const { currentIndex, totalGroups, onNext, onBack, onShowAll, onBackToSettings } = props;
    
    const canGoBack = currentIndex > 0;
    const canGoNext = currentIndex < totalGroups - 1;

    return (
        <div className="w-full max-w-4xl bg-black rounded-xl p-3 mt-4 text-white shadow-lg">
            <div className="flex justify-between items-center">
                {/* Left Side: Settings & Export */}
                <div className="flex items-center gap-4">
                    <ControlButton icon={<SettingsIcon className="w-8 h-8"/>} text="Settings" onClick={onBackToSettings}/>
                    <div className="h-12 border-l border-gray-600"></div>
                    <ControlButton icon={<SoundIcon className="w-7 h-7"/>} text="Sounds" />
                    <div className="flex flex-col items-center">
                        <span className="text-xs font-bold mb-1">Export Group {currentIndex + 1} to:</span>
                        <div className="flex gap-4">
                           <ControlButton icon={<ClipboardIcon className="w-6 h-6"/>} text="Clipboard" />
                           <ControlButton icon={<CsvIcon className="w-6 h-6"/>} text="CSV File" />
                           <ControlButton icon={<SavedListsIcon className="w-6 h-6"/>} text="Saved Lists" />
                        </div>
                    </div>
                </div>

                {/* Right Side: Navigation */}
                <div className="flex items-center gap-4">
                    <button onClick={onBack} disabled={!canGoBack} className="flex items-center gap-2 text-xl font-bold hover:text-yellow-300 disabled:text-gray-500 transition-colors">
                        <LeftArrowCircleIcon className="w-12 h-12" disabled={!canGoBack}/>
                        <span>Back</span>
                    </button>

                    <div className="bg-white text-black text-center rounded-md px-4 py-2 font-bold text-lg">
                        Group: {currentIndex + 1} / {totalGroups}
                    </div>

                    <button onClick={onNext} disabled={!canGoNext} className="flex items-center gap-2 text-xl font-bold hover:text-yellow-300 disabled:text-gray-500 transition-colors">
                        <span>Next</span>
                        <RightArrowCircleIcon className="w-12 h-12" disabled={!canGoNext}/>
                    </button>
                    
                     <div className="h-12 border-l border-gray-600"></div>

                    <button onClick={onShowAll} className="flex items-center gap-2 text-xl font-bold hover:text-yellow-300 transition-colors">
                        <span>All</span>
                        <div className="bg-green-600 rounded-full p-1">
                          <DoubleArrowRightIcon className="w-10 h-10"/>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default GroupControlPanel;