import React, { useState, useMemo, useEffect } from 'react';
import { BackArrowIcon, DiceIcon } from './icons';
import Die from './Die';

interface DiceRollerProps {
  onBack: () => void;
}

const DiceRoller: React.FC<DiceRollerProps> = ({ onBack }) => {
  const [numDice, setNumDice] = useState(2);
  const [diceValues, setDiceValues] = useState<number[]>([]);
  const [isRolling, setIsRolling] = useState(false);
  const [key, setKey] = useState(0);

  useEffect(() => {
    // Set initial dice state without animation
    setDiceValues(Array.from({ length: 2 }, () => Math.floor(Math.random() * 6) + 1));
  }, []);

  const rollDice = () => {
    if (isRolling) return;
    
    setIsRolling(true);
    setKey(prev => prev + 1);

    setDiceValues([]);

    setTimeout(() => {
      const newValues = Array.from({ length: numDice }, () => Math.floor(Math.random() * 6) + 1);
      setDiceValues(newValues);
      setIsRolling(false);
    }, 1200);
  };
  
  const handleNumDiceChange = (num: number) => {
    if (isRolling) return;
    setNumDice(num);
    setDiceValues(Array.from({ length: num }, () => Math.floor(Math.random() * 6) + 1));
  };

  const total = useMemo(() => {
    return diceValues.reduce((sum, val) => sum + val, 0);
  }, [diceValues]);

  return (
    <div className="flex flex-col items-center bg-white p-6 md:p-8 rounded-lg shadow-xl border border-gray-200 w-full max-w-4xl mx-auto">
      <button onClick={onBack} className="self-start flex items-center text-blue-600 hover:text-blue-800 mb-6 font-semibold">
        <BackArrowIcon className="w-5 h-5 mr-2" />
        Back to Home
      </button>

      <h2 className="text-4xl font-bold text-gray-700 mb-4 flex items-center gap-3">
        <DiceIcon className="w-10 h-10 text-gray-700" />
        Dice Roller
      </h2>
      <p className="text-gray-600 mb-8 text-center max-w-lg">A virtual dice roller for games and random number generation. Select the number of dice you want to roll, then click "Roll Dice!" to see the results. The total of all dice is automatically calculated for you.</p>

      <div className="bg-gray-100 p-4 rounded-lg w-full mb-8 border border-gray-200">
        <p className="text-center font-semibold text-gray-700">Number of Dice:</p>
        <div className="flex justify-center flex-wrap gap-2 mt-2">
          {[1, 2, 3, 4, 5, 6].map(num => (
            <button
              key={num}
              onClick={() => handleNumDiceChange(num)}
              disabled={isRolling}
              className={`w-14 h-14 rounded-lg font-bold text-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                numDice === num ? 'bg-blue-600 text-white shadow-md scale-110' : 'bg-white hover:bg-blue-100 text-gray-800 border'
              }`}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      <div key={key} className="flex flex-wrap justify-center items-center gap-4 p-6 min-h-[150px] md:min-h-[200px] w-full">
        {isRolling ? (
            <div className="text-2xl text-gray-500 font-semibold animate-pulse">Rolling...</div>
        ) : (
          diceValues.map((value, index) => (
             <div key={index} className="animate-pop-in" style={{animationDelay: `${index * 100}ms`}}>
                <Die value={value} />
             </div>
          ))
        )}
      </div>

      {!isRolling && diceValues.length > 0 && (
        <div className="text-center bg-green-100 border border-green-300 text-green-800 p-3 rounded-lg mt-6 text-2xl font-semibold animate-pop-in" style={{animationDelay: '200ms'}}>
          Total:
          <span className="font-bold text-4xl ml-3">{total}</span>
        </div>
      )}

      <button
        onClick={rollDice}
        disabled={isRolling}
        className="mt-8 bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-12 rounded-lg text-2xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg transform hover:scale-105 active:scale-100"
      >
        <span className="flex items-center gap-3">
            <DiceIcon className="w-8 h-8"/>
            {isRolling ? '...' : 'Roll Dice!'}
        </span>
      </button>

      <style>{`
        .animate-pop-in {
            animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) both;
            transform-origin: center;
        }

        @keyframes popIn {
            0% {
                transform: scale(0.5);
                opacity: 0;
            }
            100% {
                transform: scale(1);
                opacity: 1;
            }
        }
      `}</style>
    </div>
  );
};

export default DiceRoller;