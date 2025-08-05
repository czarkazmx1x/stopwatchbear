import React, { useState } from 'react';
import { TallyIcon } from './icons';

const PixelSymbol = ({ symbol, colorClass }: { symbol: 'X' | 'O', colorClass: string }) => {
    return (
        <div className={`font-mono font-black text-6xl ${colorClass}`} style={{ textShadow: '3px 3px 0px rgba(0,0,0,0.4)' }}>
            {symbol}
        </div>
    );
}

const DigitalDisplay = ({ value }: { value: number }) => {
    const paddedValue = String(value).padStart(3, '0');
    return (
        <div className="font-mono text-8xl lg:text-9xl text-[#afff2f] bg-black/40 p-2 rounded-lg shadow-inner" style={{ letterSpacing: '0.05em', textShadow: '0 0 8px #afff2f, 0 0 12px #afff2f' }}>
            {paddedValue}
        </div>
    );
}

const SquidGameCounter: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [countX, setCountX] = useState(1);
    const [countO, setCountO] = useState(1);

    const handleIncrement = (setter: React.Dispatch<React.SetStateAction<number>>) => setter(prev => prev + 1);
    const handleDecrement = (setter: React.Dispatch<React.SetStateAction<number>>) => setter(prev => Math.max(0, prev - 1));

    return (
        <div className="w-full max-w-4xl mx-auto" style={{ fontFamily: 'Arial, sans-serif' }}>
            <div className="bg-[#1b4f59] rounded-xl p-4 mb-6 shadow-lg border-2 border-[#3c8d9c] text-white">
                 <div className="flex items-center mb-2">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mr-4 flex-shrink-0">
                        <TallyIcon className="h-8 w-8 text-[#1b4f59]" />
                    </div>
                    <h1 className="text-3xl font-bold">Squid Game Counter!</h1>
                </div>
                <p className="mb-4">A fun and visual Squid Game Counter! Want to carry on playing? Or maybe you just need a way to see which group decides lunch? This counter can help!</p>
                <button 
                    onClick={onBack} 
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg text-lg transition-transform hover:scale-105 border-2 border-green-800 shadow-md">
                    Try more Counters, Tally, and Clickers!
                </button>
            </div>
            
            <div className="bg-[#0f343a] p-4 sm:p-8 rounded-xl border-2 border-black/20" style={{ backgroundImage: "repeating-linear-gradient(90deg, hsla(0,0%,100%,0.05) 0px, hsla(0,0%,100%,0.05) 1px, transparent 1px, transparent 60px), repeating-linear-gradient(0deg, hsla(0,0%,100%,0.05) 0px, hsla(0,0%,100%,0.05) 1px, transparent 1px, transparent 60px)" }}>
                <div className="bg-[#101418]/80 p-4 sm:p-6 rounded-2xl shadow-inner border-2 border-gray-900/50">
                    <div className="flex justify-around items-center">
                        <div className="flex flex-col items-center space-y-3">
                            <PixelSymbol symbol="X" colorClass="text-red-500" />
                            <DigitalDisplay value={countX} />
                        </div>

                        <span className="font-mono text-6xl text-gray-500">:</span>

                        <div className="flex flex-col items-center space-y-3">
                            <PixelSymbol symbol="O" colorClass="text-blue-400" />
                            <DigitalDisplay value={countO} />
                        </div>
                    </div>
                </div>

                <div className="flex justify-around items-start mt-8">
                    <div className="flex flex-col items-center space-y-3">
                        <button 
                            onClick={() => handleIncrement(setCountX)}
                            className="w-32 h-32 sm:w-40 sm:h-40 rounded-full flex items-center justify-center text-white shadow-lg transition-transform active:scale-95 border-4 border-black/50"
                            style={{ background: 'radial-gradient(circle at 50% 40%, #f44336, #b71c1c)'}}
                            aria-label="Increment X score"
                            >
                            <span className="text-7xl font-black" style={{ textShadow: '3px 3px 5px rgba(0,0,0,0.5)' }}>X</span>
                        </button>
                        <button 
                            onClick={() => handleDecrement(setCountX)}
                            className="w-12 h-12 rounded-full flex items-center justify-center bg-gray-600 hover:bg-gray-700 text-white font-bold text-xl shadow-md transition-transform active:scale-95"
                            aria-label="Decrement X score"
                            >
                            -1
                        </button>
                    </div>

                    <div className="flex flex-col items-center space-y-3">
                        <button 
                            onClick={() => handleIncrement(setCountO)}
                            className="w-32 h-32 sm:w-40 sm:h-40 rounded-full flex items-center justify-center text-white shadow-lg transition-transform active:scale-95 border-4 border-black/50"
                            style={{ background: 'radial-gradient(circle at 50% 40%, #42a5f5, #1565c0)'}}
                            aria-label="Increment O score"
                            >
                            <span className="text-7xl font-black" style={{ textShadow: '3px 3px 5px rgba(0,0,0,0.5)' }}>O</span>
                        </button>
                        <button 
                             onClick={() => handleDecrement(setCountO)}
                            className="w-12 h-12 rounded-full flex items-center justify-center bg-gray-600 hover:bg-gray-700 text-white font-bold text-xl shadow-md transition-transform active:scale-95"
                            aria-label="Decrement O score"
                            >
                            -1
                        </button>
                    </div>
                </div>
                <div className="text-right text-xs text-gray-500 mt-4 pr-2 font-mono">000:000</div>
            </div>
        </div>
    )
}

export default SquidGameCounter;
