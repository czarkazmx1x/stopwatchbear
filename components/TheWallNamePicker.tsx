import React, { useState, useMemo, useCallback } from 'react';
import { BackArrowIcon } from './icons';

interface TheWallNamePickerProps {
    onBack: () => void;
}

const TheWallNamePicker: React.FC<TheWallNamePickerProps> = ({ onBack }) => {
    const [names, setNames] = useState('Jacob\nNoah\nBenjamin\nWilliam\nJames\nLogan\nMichael\nElijah\nOliver\nLucas\nMason\nEthan');
    const [isPicking, setIsPicking] = useState(false);
    const [winner, setWinner] = useState<string | null>(null);
    const [highlightedIndex, setHighlightedIndex] = useState<number | null>(null);

    const nameList = useMemo(() => names.split('\n').filter(name => name.trim() !== ''), [names]);

    const pickWinner = useCallback(() => {
        if (isPicking || nameList.length < 2) return;

        setIsPicking(true);
        setWinner(null);
        setHighlightedIndex(null);

        const totalDuration = 4000; // 4 seconds total
        const finalWinnerIndex = Math.floor(Math.random() * nameList.length);
        let intervalTime = 50;
        let elapsed = 0;

        const animationStep = () => {
            const randomIndex = Math.floor(Math.random() * nameList.length);
            setHighlightedIndex(randomIndex);
            
            elapsed += intervalTime;
            intervalTime *= 1.1; // Slow down

            if (elapsed < totalDuration) {
                setTimeout(animationStep, intervalTime);
            } else {
                // Final reveal
                setHighlightedIndex(finalWinnerIndex);
                setTimeout(() => {
                    setIsPicking(false);
                    setWinner(nameList[finalWinnerIndex]);
                }, 1000); // Wait 1s on the winner before showing modal
            }
        };

        animationStep();

    }, [isPicking, nameList]);

    return (
        <>
            <div className="flex flex-col items-center bg-white p-6 md:p-8 rounded-lg shadow-xl border border-gray-200 w-full mx-auto">
                <button onClick={onBack} className="self-start flex items-center text-blue-600 hover:text-blue-800 mb-6 font-semibold">
                    <BackArrowIcon className="w-5 h-5 mr-2" />
                    Back to Picker Selection
                </button>
                <h2 className="text-4xl font-bold text-gray-700 mb-4">The Wall Name Picker</h2>
                <p className="text-gray-600 mb-6 text-center max-w-3xl mx-auto">
                    Enter names below and click "Pick a Name" to see a winner selected from the wall. This visual picker highlights names at random before landing on a final choice.
                </p>

                <div className="w-full grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="md:col-span-1">
                        <h3 className="text-xl font-semibold mb-2">Enter Names</h3>
                        <textarea
                            value={names}
                            onChange={(e) => setNames(e.target.value)}
                            rows={12}
                            className="w-full p-2 border border-gray-300 rounded-lg shadow-inner focus:ring-2 focus:ring-blue-400"
                            placeholder="Enter one name per line"
                            disabled={isPicking}
                            aria-label="List of names for The Wall picker"
                        />
                        <p className="text-sm text-gray-500 mt-1">{nameList.length} names entered.</p>
                        <button
                            onClick={pickWinner}
                            disabled={isPicking || nameList.length < 2}
                            className="mt-4 w-full bg-black hover:bg-gray-800 text-white font-bold py-3 px-4 rounded-lg text-xl transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label="Pick a winner from the wall"
                        >
                            {isPicking ? 'Picking...' : 'Pick a Name'}
                        </button>
                    </div>

                    <div className="md:col-span-3 p-4 bg-gray-100 border border-gray-200 rounded-lg min-h-[300px]">
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                            {nameList.map((name, index) => {
                                const isHighlighted = highlightedIndex === index;
                                const isWinner = winner === name && highlightedIndex === index && !isPicking;
                                return (
                                    <div
                                        key={index}
                                        className={`
                                            p-3 rounded-md text-center font-semibold text-gray-800 break-words
                                            transition-all duration-150 ease-in-out
                                            ${isHighlighted ? 'bg-yellow-300 border-2 border-yellow-500 scale-110 shadow-lg' : 'bg-white border'}
                                            ${isWinner ? 'animate-pulse' : ''}
                                        `}
                                    >
                                        {name}
                                    </div>
                                );
                            })}
                        </div>
                         {nameList.length === 0 && (
                            <div className="flex items-center justify-center h-full text-gray-500">
                                Enter some names to see them on The Wall!
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {winner && (
                <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50" onClick={() => setWinner(null)} role="dialog" aria-modal="true" aria-labelledby="winner-heading">
                    <div className="bg-white p-10 rounded-2xl shadow-2xl text-center max-w-sm w-full mx-4" onClick={e => e.stopPropagation()}>
                        <p className="text-2xl text-gray-600 mb-2">The winner is...</p>
                        <h3 id="winner-heading" className="text-6xl font-bold text-green-600 animate-pulse break-words">{winner}</h3>
                        <button onClick={() => setWinner(null)} className="mt-8 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-lg">
                            Close
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default TheWallNamePicker;