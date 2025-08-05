import React from 'react';

interface DieProps {
  value: number;
}

const Dot = () => <div className="w-4 h-4 md:w-5 md:h-5 bg-gray-800 rounded-full" />;

const Die: React.FC<DieProps> = ({ value }) => {
  const patterns: { [key: number]: React.ReactNode } = {
    1: (
      <div className="flex justify-center items-center h-full">
        <Dot />
      </div>
    ),
    2: (
      <div className="flex flex-col justify-between h-full">
        <div className="self-start"><Dot /></div>
        <div className="self-end"><Dot /></div>
      </div>
    ),
    3: (
      <div className="flex flex-col justify-between h-full">
        <div className="self-start"><Dot /></div>
        <div className="self-center"><Dot /></div>
        <div className="self-end"><Dot /></div>
      </div>
    ),
    4: (
      <div className="flex justify-between h-full">
        <div className="flex flex-col justify-between"><Dot /><Dot /></div>
        <div className="flex flex-col justify-between"><Dot /><Dot /></div>
      </div>
    ),
    5: (
      <div className="flex justify-between h-full">
        <div className="flex flex-col justify-between"><Dot /><Dot /></div>
        <div className="flex justify-center items-center h-full"><Dot /></div>
        <div className="flex flex-col justify-between"><Dot /><Dot /></div>
      </div>
    ),
    6: (
      <div className="flex justify-between h-full w-full">
        <div className="flex flex-col justify-between"><Dot /><Dot /><Dot /></div>
        <div className="flex flex-col justify-between"><Dot /><Dot /><Dot /></div>
      </div>
    ),
  };

  return (
    <div className="w-24 h-24 md:w-28 md:h-28 bg-white rounded-xl shadow-lg border-2 border-gray-200 p-3">
      {patterns[value] || <div />}
    </div>
  );
};

export default Die;