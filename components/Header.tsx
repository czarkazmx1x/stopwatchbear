import React from 'react';
import { UpArrowIcon, DownArrowIcon, StarIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-b from-[#6a5acd] to-[#483d8b] shadow-lg text-white">
      <div className="container mx-auto px-4 py-2 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="flex flex-col">
            <UpArrowIcon className="w-6 h-6 text-green-400" />
            <DownArrowIcon className="w-6 h-6 text-red-400 -mt-2" />
          </div>
          <h1 className="text-3xl font-bold tracking-wider">Stopwatchbear</h1>
        </div>
        <div className="flex items-center space-x-2">
          <button className="flex items-center bg-green-500 hover:bg-green-600 text-white font-bold py-1 px-3 rounded-lg border-2 border-green-700 transition-colors">
            <StarIcon className="w-5 h-5 mr-1" />
            Log In!
          </button>
          <span className="text-gray-400">|</span>
          <button className="flex items-center bg-yellow-400 hover:bg-yellow-500 text-gray-800 font-bold py-1 px-3 rounded-lg border-2 border-yellow-600 transition-colors">
            <StarIcon className="w-5 h-5 mr-1 text-yellow-700" />
            Join Premium!
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;