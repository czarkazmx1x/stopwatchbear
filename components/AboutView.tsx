import React from 'react';
import { BackArrowIcon } from './icons';

interface AboutViewProps {
  onBack: () => void;
}

const AboutView: React.FC<AboutViewProps> = ({ onBack }) => {
  return (
    <div className="flex flex-col bg-white p-6 md:p-8 rounded-lg shadow-xl border border-gray-200 w-full max-w-4xl mx-auto text-gray-700">
      <button onClick={onBack} className="self-start flex items-center text-blue-600 hover:text-blue-800 mb-6 font-semibold">
        <BackArrowIcon className="w-5 h-5 mr-2" />
        Back to Home
      </button>
      <h2 className="text-4xl font-bold text-gray-800 mb-6 text-center">About Stopwatchbear</h2>
      <div className="space-y-6 text-lg leading-relaxed">
        <p>
          Welcome to <span className="font-bold text-blue-800">Stopwatchbear</span>! We believe that everyone needs simple, reliable, and accessible tools. Whether you're a student timing a presentation, a teacher organizing classroom activities, a developer tracking tasks, or an athlete measuring your laps, a good timer is indispensable. That's why we created Stopwatchbear—to be your go-to place for all things time-related, and more!
        </p>
        <p>
          Our mission is simple: to provide a suite of high-quality, free, and easy-to-use online tools that are available whenever and wherever you need them. No downloads, no installations, just a browser and an internet connection.
        </p>
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">What We Offer</h3>
            <ul className="list-disc list-inside space-y-2">
                <li><span className="font-semibold">Core Timers:</span> A classic Stopwatch and a flexible Countdown timer form the heart of our site.</li>
                <li><span className="font-semibold">Specialty Timers:</span> From Race Timers for managing multiple competitors to visual Classroom Timers for kids, we have specialized tools for your needs.</li>
                <li><span className="font-semibold">Random Generators:</span> Need to make a fair choice? Use our Name Picker Wheel, Dice Roller, or Group Generator to add some fun and randomness to your decisions.</li>
                <li><span className="font-semibold">Clocks & Counters:</span> Check the time around the world with our World Clock, or keep score with our fun Tally Counters.</li>
            </ul>
        </div>
        <p>
          We are constantly working to improve Stopwatchbear and add new, useful tools to our collection. We're passionate about creating a great experience for our users, with clean design, fast performance, and practical functionality.
        </p>
        <p>
          Thank you for visiting. We hope you find our tools helpful!
        </p>
      </div>
    </div>
  );
};

export default AboutView;