import React, { useState, useCallback } from 'react';
import GroupGeneratorSettings from './GroupGeneratorSettings';
import GroupDisplay from './GroupDisplay';
import AllGroupsView from './AllGroupsView';
import { BackArrowIcon } from './icons';

interface GroupGeneratorViewProps {
  onBack: () => void;
}

type ViewState = 'settings' | 'display' | 'all';

const GroupGeneratorView: React.FC<GroupGeneratorViewProps> = ({ onBack }) => {
  const [viewState, setViewState] = useState<ViewState>('settings');
  const [groups, setGroups] = useState<string[][]>([]);

  const handleGenerateGroups = useCallback((names: string[], numGroups: number | null, peoplePerGroup: number | null) => {
    const shuffledNames = [...names].sort(() => Math.random() - 0.5);
    let newGroups: string[][] = [];

    if (numGroups && numGroups > 0) {
      newGroups = Array.from({ length: numGroups }, () => []);
      shuffledNames.forEach((name, index) => {
        newGroups[index % numGroups].push(name);
      });
    } else if (peoplePerGroup && peoplePerGroup > 0) {
      for (let i = 0; i < shuffledNames.length; i += peoplePerGroup) {
        newGroups.push(shuffledNames.slice(i, i + peoplePerGroup));
      }
    }
    
    setGroups(newGroups.filter(g => g.length > 0));
    setViewState('display');
  }, []);

  const handleBackToSettings = useCallback(() => {
    setGroups([]);
    setViewState('settings');
  }, []);

  const renderContent = () => {
    switch(viewState) {
      case 'display':
        return <GroupDisplay 
                  groups={groups} 
                  onBackToSettings={handleBackToSettings}
                  onShowAll={() => setViewState('all')} 
                />;
      case 'all':
        return <AllGroupsView 
                  groups={groups} 
                  onBackToDisplay={() => setViewState('display')} 
                />;
      case 'settings':
      default:
        return <GroupGeneratorSettings onGenerate={handleGenerateGroups} />;
    }
  };

  return (
    <div className="flex flex-col bg-white p-2 sm:p-4 rounded-lg shadow-xl border border-gray-200 w-full mx-auto">
      <button onClick={viewState === 'settings' ? onBack : handleBackToSettings} className="self-start flex items-center text-blue-600 hover:text-blue-800 mb-4 font-semibold">
        <BackArrowIcon className="w-5 h-5 mr-2" />
        {viewState === 'settings' ? 'Back to Home' : 'Back to Settings'}
      </button>
      {renderContent()}
    </div>
  );
};

export default GroupGeneratorView;