import React from 'react';
import { StarIcon, FullscreenIcon, NoAdsIcon } from './icons';
import { ViewType } from '../App';

interface FooterProps {
  onGoFullscreen: () => void;
  setView: (view: ViewType) => void;
}

const Footer: React.FC<FooterProps> = ({ onGoFullscreen, setView }) => {
  return (
    <footer className="w-full mt-auto pt-8 bg-white shadow-inner-top">
      {/* Action Buttons */}
      <div className="bg-blue-900 h-8"></div>
      <div className="flex justify-center items-center flex-wrap gap-4 py-4 -mt-4">
        <button className="flex items-center bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg border-2 border-green-800 transition-transform hover:scale-105 shadow-lg">
          <StarIcon className="w-6 h-6 mr-2" />
          Add to My Page!
        </button>
        <button 
          onClick={onGoFullscreen}
          className="flex items-center bg-blue-700 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded-lg border-2 border-blue-900 transition-transform hover:scale-105 shadow-lg"
          aria-label="Toggle Fullscreen"
        >
          <FullscreenIcon className="w-6 h-6 mr-2" />
          Go Fullscreen!
        </button>
        <button className="flex items-center bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg border-2 border-red-800 transition-transform hover:scale-105 shadow-lg">
          <NoAdsIcon className="w-6 h-6 mr-2" />
          Go Ad Free!
        </button>
      </div>

      {/* Info Links */}
      <div className="bg-gray-200 py-4 border-t border-gray-300">
         <div className="container mx-auto text-center text-gray-600">
            <div className="flex justify-center items-center gap-x-4 text-sm">
                <button onClick={() => setView('about')} className="hover:underline hover:text-blue-700">About Us</button>
                <span className="select-none">|</span>
                <button onClick={() => setView('privacy')} className="hover:underline hover:text-blue-700">Privacy Policy</button>
                <span className="select-none">|</span>
                <button onClick={() => setView('contact')} className="hover:underline hover:text-blue-700">Contact Us</button>
            </div>
            <p className="text-xs mt-3 text-gray-500">© 2024 Stopwatchbear. All rights reserved.</p>
         </div>
      </div>
    </footer>
  );
};

export default Footer;