import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import NavigationBar from './components/NavigationBar';
import HomeView from './components/HomeView';
import Stopwatch from './components/Stopwatch';
import Countdown from './components/Countdown';
import RaceTimersView from './components/RaceTimersView';
import ClassroomTimersView from './components/ClassroomTimersView';
import RandomNamePickerView from './components/RandomNamePickerView';
import ClocksView from './components/ClocksView';
import GroupGeneratorView from './components/GroupGeneratorView';
import SquidGameCounter from './components/SquidGameCounter';
import DiceRoller from './components/DiceRoller';
import AboutView from './components/AboutView';
import PrivacyPolicy from './components/PrivacyPolicy';
import ContactView from './components/ContactView';
import PresentationTimerView from './components/PresentationTimerView';
import HolidayTimersView from './components/HolidayTimersView';

export type ViewType = 'home' | 'stopwatch' | 'countdown' | 'race-timers' | 'classroom-timers' | 'random-name-picker' | 'clocks' | 'group-generator' | 'tally-counters' | 'dice-roller' | 'about' | 'privacy' | 'contact' | 'presentation-timer' | 'holiday-timers';

const App: React.FC = () => {
  const [view, setView] = useState<ViewType>('home');

  const handleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        alert(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
      });
    } else {
      document.exitFullscreen();
    }
  }, []);

  const renderView = () => {
    const commonProps = {
      onBack: () => setView('home'),
    };
    switch (view) {
      case 'stopwatch':
        return <Stopwatch {...commonProps} />;
      case 'countdown':
        return <Countdown {...commonProps} />;
      case 'race-timers':
        return <RaceTimersView {...commonProps} />;
      case 'classroom-timers':
        return <ClassroomTimersView {...commonProps} />;
      case 'random-name-picker':
        return <RandomNamePickerView {...commonProps} />;
      case 'clocks':
        return <ClocksView {...commonProps} />;
      case 'group-generator':
        return <GroupGeneratorView {...commonProps} />;
      case 'dice-roller':
        return <DiceRoller {...commonProps} />;
      case 'tally-counters':
        return <SquidGameCounter {...commonProps} />;
      case 'presentation-timer':
        return <PresentationTimerView {...commonProps} />;
      case 'holiday-timers':
        return <HolidayTimersView {...commonProps} />;
      case 'about':
        return <AboutView {...commonProps} />;
      case 'privacy':
        return <PrivacyPolicy {...commonProps} />;
      case 'contact':
        return <ContactView {...commonProps} />;
      case 'home':
      default:
        return <HomeView setView={setView} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <Header />
      <NavigationBar setView={setView} />
      <main className="flex-grow container mx-auto px-4 py-8">
        {renderView()}
      </main>
      <Footer onGoFullscreen={handleFullscreen} setView={setView} />
    </div>
  );
};

export default App;