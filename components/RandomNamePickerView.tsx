import React, { useState } from 'react';
import { BackArrowIcon, WheelIcon, GridIcon } from './icons';
import NamePickerWheel from './NamePickerWheel';
import TheWallNamePicker from './TheWallNamePicker';

interface RandomNamePickerViewProps {
  onBack: () => void;
}

type PickerType = null | 'wheel' | 'wall';

const RandomNamePickerView: React.FC<RandomNamePickerViewProps> = ({ onBack }) => {
  const [selectedPicker, setSelectedPicker] = useState<PickerType>(null);

  if (selectedPicker === 'wheel') {
    return <NamePickerWheel onBack={() => setSelectedPicker(null)} />;
  }
  
  if (selectedPicker === 'wall') {
    return <TheWallNamePicker onBack={() => setSelectedPicker(null)} />;
  }

  return (
    <div className="flex flex-col items-center bg-white p-6 md:p-8 rounded-lg shadow-xl border border-gray-200 w-full max-w-4xl mx-auto">
      <button onClick={onBack} className="self-start flex items-center text-blue-600 hover:text-blue-800 mb-6 font-semibold">
        <BackArrowIcon className="w-5 h-5 mr-2" />
        Back to Home
      </button>
      <h2 className="text-4xl font-bold text-gray-700">Top Random Name Pickers!</h2>
      <div className="bg-gray-100 p-4 rounded-lg my-8 text-center w-full max-w-2xl">
        <p className="font-semibold">Premium Members can enter up to 1000 Names in the following Name Pickers!</p>
        <p>(Free users can enter up to 100 Names!)</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-3xl">
        <div 
          onClick={() => setSelectedPicker('wheel')}
          className="flex flex-col items-center p-4 border-4 border-blue-500 rounded-lg cursor-pointer hover:shadow-2xl transition-shadow"
          role="button"
          aria-label="Select Name Picker Wheel"
        >
          <div className="w-full max-w-xs">
            <WheelIcon />
          </div>
          <p className="mt-4 font-bold text-lg">Name Picker Wheel</p>
        </div>
        <div 
          onClick={() => setSelectedPicker('wall')}
          className="flex flex-col items-center p-4 border-4 border-black rounded-lg cursor-pointer hover:shadow-2xl transition-shadow"
          role="button"
          aria-label="Select The Wall Name Picker"
        >
          <div className="w-full max-w-xs">
            <GridIcon />
          </div>
          <p className="mt-4 font-bold text-lg">The Wall Name Picker</p>
        </div>
      </div>
    </div>
  );
};

export default RandomNamePickerView;