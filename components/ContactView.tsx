import React from 'react';
import { BackArrowIcon } from './icons';

interface ContactViewProps {
  onBack: () => void;
}

const ContactView: React.FC<ContactViewProps> = ({ onBack }) => {
  return (
    <div className="flex flex-col items-center bg-white p-6 md:p-8 rounded-lg shadow-xl border border-gray-200 w-full max-w-4xl mx-auto text-gray-700">
      <button onClick={onBack} className="self-start flex items-center text-blue-600 hover:text-blue-800 mb-6 font-semibold">
        <BackArrowIcon className="w-5 h-5 mr-2" />
        Back to Home
      </button>
      <h2 className="text-4xl font-bold text-gray-800 mb-6 text-center">Contact Us</h2>
      <div className="space-y-6 text-lg leading-relaxed text-center max-w-2xl">
        <p>
          We'd love to hear from you! Whether you have a question about our tools, a suggestion for a new feature, or just want to say hello, feel free to reach out.
        </p>
        
        <div className="bg-blue-50 p-8 rounded-lg border border-blue-200">
            <p className="font-semibold text-xl text-blue-800">
                For all inquiries, please email us at:
            </p>
            <a 
                href="mailto:contact@stopwatchbear.com" 
                className="text-2xl font-bold text-blue-600 hover:text-blue-800 hover:underline break-words"
            >
                contact@stopwatchbear.com
            </a>
        </div>

        <p>
          We do our best to respond to all messages as quickly as possible. Thank you for using Stopwatchbear!
        </p>
      </div>
    </div>
  );
};

export default ContactView;