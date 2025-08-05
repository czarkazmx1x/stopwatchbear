import React from 'react';
import { BackArrowIcon } from './icons';

interface PrivacyPolicyProps {
  onBack: () => void;
}

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onBack }) => {
  return (
    <div className="flex flex-col bg-white p-6 md:p-8 rounded-lg shadow-xl border border-gray-200 w-full max-w-4xl mx-auto text-gray-700">
      <button onClick={onBack} className="self-start flex items-center text-blue-600 hover:text-blue-800 mb-6 font-semibold">
        <BackArrowIcon className="w-5 h-5 mr-2" />
        Back to Home
      </button>
      <h2 className="text-4xl font-bold text-gray-800 mb-6 text-center">Privacy Policy for Stopwatchbear</h2>
      <div className="space-y-6 text-base leading-relaxed text-left">
        <p className="italic text-sm text-gray-600">Last updated: [Date]</p>
        
        <p className="font-bold text-red-700 text-center bg-red-100 p-3 rounded-lg">
          Disclaimer: This is a template privacy policy. You must consult with a legal professional to ensure this policy is complete and accurate for your specific situation and jurisdiction.
        </p>

        <p>Stopwatchbear ("us", "we", or "our") operates the Stopwatchbear website (the "Service"). This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.</p>

        <div>
            <h3 className="text-2xl font-semibold mb-2">Information Collection and Use</h3>
            <p>We do not require users to create an account or provide personally identifiable information to use the basic features of our Service, such as the stopwatch and timers. Information you voluntarily enter, such as names for the "Name Picker Wheel" or "Group Generator," is processed in your browser and is not stored on our servers.</p>
        </div>

        <div>
            <h3 className="text-2xl font-semibold mb-2">Log Data & Cookies</h3>
            <p>Like many site operators, we may collect information that your browser sends whenever you visit our Service ("Log Data"). This Log Data may include information such as your computer's Internet Protocol ("IP") address, browser type, browser version, the pages of our Service that you visit, the time and date of your visit, and other statistics.</p>
            <p>Cookies are files with a small amount of data, which may include an anonymous unique identifier. We may use cookies to collect information to improve our services for you. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.</p>
        </div>

        <div>
            <h3 className="text-2xl font-semibold mb-2">Third-Party Advertising</h3>
            <p>We may use third-party advertising companies to serve ads when you visit our website. These companies may use information (not including your name, address, email address, or telephone number) about your visits to this and other websites in order to provide advertisements about goods and services of interest to you.</p>
            <ul className="list-disc list-inside space-y-1 mt-2 pl-4">
                <li>Google, as a third-party vendor, uses cookies to serve ads on our Service.</li>
                <li>Google's use of the DART cookie enables it to serve ads to our users based on their visit to our Service and other sites on the Internet.</li>
                <li>Users may opt out of the use of the DART cookie by visiting the Google ad and content network privacy policy.</li>
            </ul>
        </div>

        <div>
            <h3 className="text-2xl font-semibold mb-2">Changes to This Privacy Policy</h3>
            <p>We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes.</p>
        </div>

         <div>
            <h3 className="text-2xl font-semibold mb-2">Contact Us</h3>
            <p>If you have any questions about this Privacy Policy, please contact us.</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;