import React, { useState, useMemo } from 'react';
import { BackArrowIcon, WheelPointerIcon } from './icons';

const COLORS = ['#FF5722', '#FFC107', '#4CAF50', '#2196F3', '#9C27B0', '#E91E63', '#3F51B5', '#009688'];

// Helper function to create SVG arc path
const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
    const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
    return {
        x: centerX + (radius * Math.cos(angleInRadians)),
        y: centerY + (radius * Math.sin(angleInRadians))
    };
}

const getArcPath = (cx: number, cy: number, r: number, startAngle: number, endAngle: number) => {
    // To prevent the arc from collapsing on itself when it's a full circle
    if (endAngle - startAngle >= 360) {
        endAngle = startAngle + 359.99;
    }
    
    const start = polarToCartesian(cx, cy, r, endAngle);
    const end = polarToCartesian(cx, cy, r, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

    const d = [
        "M", start.x, start.y, 
        "A", r, r, 0, largeArcFlag, 0, end.x, end.y,
        "L", cx, cy,
        "Z"
    ].join(" ");
    return d;
};


const NamePickerWheel: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [names, setNames] = useState('Abi\nFiona\nGeorge\nColin\nAaron\nKim\nJim\nDave');
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [winner, setWinner] = useState<string | null>(null);

  const nameList = useMemo(() => names.split('\n').filter(name => name.trim() !== ''), [names]);
  const segmentAngle = 360 / (nameList.length || 1);

  const handleSpin = () => {
    if (spinning || nameList.length === 0) return;
    
    setWinner(null);
    setSpinning(true);

    const randomSpins = Math.floor(Math.random() * 5) + 5; // 5 to 9 full spins
    const randomStopAngle = Math.floor(Math.random() * 360);
    const totalRotation = rotation - (rotation % 360) + (randomSpins * 360) + randomStopAngle;

    setRotation(totalRotation);

    setTimeout(() => {
      setSpinning(false);
      const finalRotation = totalRotation % 360;
      
      // Correctly calculate the winning segment.
      // The pointer is at the top (0 degrees). A clockwise rotation of `finalRotation`
      // means the segment that was originally at `360 - finalRotation` is now at the top.
      const winningAngle = (360 - finalRotation) % 360;
      const winningSegmentIndex = Math.floor(winningAngle / segmentAngle);

      if (nameList[winningSegmentIndex]) {
        setWinner(nameList[winningSegmentIndex]);
      }
    }, 4000); // Corresponds to the transition duration
  };

  return (
    <>
      <div className="flex flex-col items-center bg-white p-6 md:p-8 rounded-lg shadow-xl border border-gray-200 w-full max-w-6xl mx-auto">
          <button onClick={onBack} className="self-start flex items-center text-blue-600 hover:text-blue-800 mb-6 font-semibold">
              <BackArrowIcon className="w-5 h-5 mr-2" />
              Back to Picker Selection
          </button>
          <h2 className="text-4xl font-bold text-gray-700 mb-4">Name Picker Wheel</h2>
          <p className="text-gray-600 mb-6 text-center max-w-3xl mx-auto">Randomly select a name from a list with this fun, spinning wheel. Enter names in the text box (one per line), then click 'Spin!' to see who the winner is. Perfect for giveaways, choosing teams, or making random decisions.</p>
          
          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-1">
                  <h3 className="text-xl font-semibold mb-2">Enter Names</h3>
                  <textarea
                      value={names}
                      onChange={(e) => setNames(e.target.value)}
                      rows={10}
                      className="w-full p-2 border border-gray-300 rounded-lg shadow-inner focus:ring-2 focus:ring-blue-400"
                      placeholder="Enter one name per line"
                      disabled={spinning}
                      aria-label="List of names for the picker wheel"
                  ></textarea>
                   <button
                      onClick={handleSpin}
                      disabled={spinning || nameList.length < 2}
                      className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg text-2xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      aria-label="Spin the wheel"
                  >
                      {spinning ? 'Spinning...' : 'Spin!'}
                  </button>
              </div>
              <div className="md:col-span-2 flex items-center justify-center min-h-[300px]">
                  <div className="relative w-full max-w-sm aspect-square">
                       <div 
                          className="absolute w-full h-full" 
                          style={{ 
                            transform: `rotate(${rotation}deg)`, 
                            transition: 'transform 4s cubic-bezier(0.25, 0.1, 0.25, 1)' 
                          }}
                        >
                          <svg viewBox="0 0 100 100" className="w-full h-full">
                              <g>
                                  {nameList.map((name, i) => (
                                      <g key={i}>
                                          <path
                                              d={getArcPath(50, 50, 50, segmentAngle * i, segmentAngle * (i + 1))}
                                              fill={COLORS[i % COLORS.length]}
                                              stroke="#fff"
                                              strokeWidth="1"
                                          />
                                          <text 
                                            x="50"
                                            y="20"
                                            transform={`rotate(${segmentAngle * i + segmentAngle / 2}, 50, 50)`}
                                            fill="white" 
                                            fontSize="6" 
                                            textAnchor="middle"
                                            style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.7)' }}
                                          >
                                            {name.length > 10 ? `${name.substring(0, 9)}…` : name}
                                          </text>
                                      </g>
                                  ))}
                              </g>
                          </svg>
                       </div>
                       <button
                         onClick={handleSpin}
                         disabled={spinning || nameList.length < 2}
                         aria-label="Spin the wheel"
                         className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white rounded-full border-4 border-gray-400 flex items-center justify-center text-black font-bold text-xl cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                       >
                          Spin
                       </button>
                       <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2" aria-hidden="true">
                          <WheelPointerIcon className="w-8 h-10 text-gray-800 drop-shadow-lg" />
                       </div>
                  </div>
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

export default NamePickerWheel;