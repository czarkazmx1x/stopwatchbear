import React from 'react';

export const PlayIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z" />
  </svg>
);

export const PauseIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
  </svg>
);

export const ResetIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" />
  </svg>
);

export const UpArrowIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2L2 12h7v10h6V12h7L12 2z"/>
  </svg>
);

export const DownArrowIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 22L22 12h-7V2H9v10H2l10 10z"/>
  </svg>
);

export const StarIcon = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} style={style}>
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
  </svg>
);

export const FullscreenIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4h4m12 4V4h-4M4 16v4h4m12-4v4h-4" />
  </svg>
);

export const NoAdsIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-5-9h10v2H7v-2z"/>
    <path d="M0 0h24v24H0z" fill="none"/>
    <path d="M4.34 4.34L19.66 19.66" stroke="white" strokeWidth="2" />
  </svg>
);


export const RunningIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm-2.2 13.04l.7-3.52c.1-.47-.23-.92-.7-.92-.3 0-.57.26-.67.57l-1.12 3.4c-.26.79.23 1.64 1.1 1.64.38 0 .73-.21.92-.51zM11.27 15.5H13v4h-1.4l-1.1-3.3c-.1-.3-.37-.5-.67-.5-.47 0-.8.45-.7.92l.7 3.52c.15.75.81 1.28 1.57 1.28.98 0 1.81-.69 1.97-1.64l1.12-6.38c.13-.74-.44-1.42-1.2-1.42-.51 0-.97.35-1.12.83l-1.87 4.37zM6.6 9.32c-.49 0-.9.41-.9.9s.41.9.9.9.9-.41.9-.9-.4-.9-.9-.9zm-1.8 4.34l.2-1.01c.1-.47-.23-.92-.7-.92s-.8.45-.7.92l-.2 1.01c-.15.75.41 1.43 1.15 1.43.49 0 .93-.29 1.1-.72l.9-2.28c.13-.33.04-.71-.22-.94s-.65-.26-.95-.03l-2.02 1.52c-.52.39-.62 1.14-.23 1.66s1.14.62 1.66.23l.01-.01z"/></svg>
);

export const AppleIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M19.1 12.4C19 12.1 17.3 11 17.3 11c.1 1.7-1.1 3.2-1.1 3.2s-1 1.4-2.4 1.4c-1.6 0-2.1-1.3-3.6-1.3-1.5 0-2.3 1.2-3.6 1.2-1.4 0-2.6-1.5-2.6-3.4 0-2.3 1.9-3.5 3.3-3.5 1.3 0 2.1.9 3.1.9s1.7-.9 3.1-.9c.6 0 1.6.2 1.6.2s-1.8-1.2-1.7-2.9c0-.1 2.3.8 2.3.9 0 .1-.5 1.9.7 2.8zM14.6 6c.9-.9 1.3-2.2 1.2-3.4-.9.1-2.2.6-3.1 1.5-.8.8-1.4 2.1-1.2 3.3.9-.1 2.2-.5 3.1-1.4z"/></svg>
);

export const HolidayIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L9.5 7H3l5.5 4.5L6 18l6-4.5 6 4.5-2.5-6.5L21 7h-6.5L12 2zm0 10.5l-2.5 2 1-3H8l2.5-2 1 3h2.5l-2.5 2z"/></svg>
);

export const QuestionIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"/></svg>
);

export const DiceIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M21 5H3v14h18V5zM7 8C7.55 8 8 7.55 8 7s-.45-1-1-1-1 .45-1 1 .45 1 1 1zm5 5c.55 0 1-.45 1-1s-.45-1-1-1-1 .45-1 1 .45 1 1 1zm-5 5c.55 0 1-.45 1-1s-.45-1-1-1-1 .45-1 1 .45 1 1 1zm5-5c.55 0 1-.45 1-1s-.45-1-1-1-1 .45-1 1 .45 1 1 1zm5 5c.55 0 1-.45 1-1s-.45-1-1-1-1 .45-1 1 .45 1 1 1zm0-5c.55 0 1-.45 1-1s-.45-1-1-1-1 .45-1 1 .45 1 1 1z"/></svg>
);

export const PresentationIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M21.41 4.59L19 2H5L2.59 4.59C2.21 4.97 2 5.48 2 6v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-.52-.21-1.03-.59-1.41zM12 18l-6-5h12l-6 5zM4 6l8-5 8 5H4z"/></svg>
);

export const GroupIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
);

export const BackArrowIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
  </svg>
);

export const CloseIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );

export const TimerIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
      <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
    </svg>
  );

export const TallyIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="6" y1="5" x2="6" y2="19"></line>
        <line x1="10" y1="5" x2="10" y2="19"></line>
        <line x1="14" y1="5" x2="14" y2="19"></line>
        <line x1="18" y1="5" x2="18" y2="19"></line>
        <line x1="4" y1="11" x2="20" y2="9"></line>
    </svg>
);

export const WheelIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="50" cy="50" r="48" fill="#e0e0e0" stroke="#333" strokeWidth="2"/>
      <path d="M 50 50 L 50 2 A 48 48 0 0 1 93.3 25.5 Z" fill="#4CAF50"/>
      <path d="M 50 50 L 93.3 25.5 A 48 48 0 0 1 93.3 74.5 Z" fill="#FFC107"/>
      <path d="M 50 50 L 93.3 74.5 A 48 48 0 0 1 50 98 Z" fill="#2196F3"/>
      <path d="M 50 50 L 50 98 A 48 48 0 0 1 6.7 74.5 Z" fill="#E91E63"/>
      <path d="M 50 50 L 6.7 74.5 A 48 48 0 0 1 6.7 25.5 Z" fill="#9C27B0"/>
      <path d="M 50 50 L 6.7 25.5 A 48 48 0 0 1 50 2 Z" fill="#FF5722"/>
      <circle cx="50" cy="50" r="15" fill="#f44336" stroke="white" strokeWidth="2"/>
      <text x="50" y="55" textAnchor="middle" fill="white" fontWeight="bold" fontSize="12">Spin</text>
    </svg>
);

export const GridIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <rect id="cell" width="30" height="30" stroke="black" strokeWidth="2" />
      </defs>
      <use href="#cell" x="5" y="5" fill="#a5d6a7"/>
      <use href="#cell" x="35" y="5" fill="#90caf9"/>
      <use href="#cell" x="65" y="5" fill="#a5d6a7"/>
      <use href="#cell" x="5" y="35" fill="#90caf9"/>
      <use href="#cell" x="35" y="35" fill="#ffeb3b"/>
      <use href="#cell" x="65" y="35" fill="#90caf9"/>
      <use href="#cell" x="5" y="65" fill="#a5d6a7"/>
      <use href="#cell" x="35" y="65" fill="#90caf9"/>
      <use href="#cell" x="65" y="65" fill="#a5d6a7"/>
      <text x="50" y="53" textAnchor="middle" fill="black" fontWeight="bold" fontSize="12">The</text>
      <text x="50" y="65" textAnchor="middle" fill="black" fontWeight="bold" fontSize="12">Wall</text>
    </svg>
);

export const WheelPointerIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 30 36" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M15 36 L0 0 H30 Z" fill="#333" />
        <path d="M15 36 L0 0 H15 Z" fill="#555" />
    </svg>
);

export const AnalogClockIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="50" cy="50" r="48" fill="#fff" stroke="#333" strokeWidth="4" />
        <line x1="50" y1="50" x2="50" y2="15" stroke="#333" strokeWidth="4" strokeLinecap="round" />
        <line x1="50" y1="50" x2="75" y2="50" stroke="#333" strokeWidth="6" strokeLinecap="round" />
        <circle cx="50" cy="50" r="5" fill="#333" />
    </svg>
);

export const DigitalClockIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 100 50" xmlns="http://www.w3.org/2000/svg" className={className}>
        <rect width="100" height="50" rx="5" fill="#333" />
        <text x="50" y="32" fontFamily="monospace, 'Courier New'" fontSize="24" fill="#34D399" textAnchor="middle">10:09</text>
    </svg>
);

export const WorldIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
    </svg>
);

export const PlusIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
    </svg>
);

export const SettingsIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z"/>
    </svg>
);

export const SoundIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
    </svg>
);

export const ClipboardIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
    </svg>
);

export const CsvIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zM9.5 14H7.25l.75-1.5H6l-.75 1.5H3.5l2-4h2l2 4zm-1-2.25L7.94 10.5 7.38 11.75h1.25zm5.75 3.25h-1.5v-4h1.5v1.25h2v1.5h-2V15zm4.5-1v-2h-1.5v.75H16v1.5h1.5V15h1.25l-1.25-1.75zM13 9V3.5L18.5 9H13z"/>
    </svg>
);

export const SavedListsIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z"/>
    </svg>
);


export const LeftArrowCircleIcon = ({ className, disabled }: { className?: string, disabled?: boolean }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill={disabled ? '#718096' : 'currentColor'}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-2.71-4.59L14.3 12l-5.01-5.01L10.7 5.58 17.12 12l-6.42 6.42z" transform="scale(-1, 1) translate(-24, 0)"/>
    </svg>
);

export const RightArrowCircleIcon = ({ className, disabled }: { className?: string, disabled?: boolean }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill={disabled ? '#718096' : 'currentColor'}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zM9.29 16.41L14.3 12 9.29 7.59 10.7 6.17 17.12 12l-6.42 6.42z"/>
    </svg>
);

export const DoubleArrowRightIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M6.41 6L5 7.41 9.58 12 5 16.59 6.41 18l6-6-6-6zm8.59 0L14 7.41 18.58 12 14 16.59 15.59 18l6-6-6-6z"/>
    </svg>
);

const FestiveStar = ({ id, color, scale = 1 }: { id: string, color: string, scale?: number }) => (
    <path id={id} fill={color} transform={`scale(${scale})`} d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
);

const FestiveStreamer = ({ id, color }: { id: string, color: string }) => (
    <path id={id} fill={color} d="M0,10 C5,0 15,0 20,10 S30,20 35,10" />
);

export const FestiveBorder = () => {
    const items = [
        // Top
        { type: 'star', id: 's1', color: '#3B82F6', x: '10%', y: '1%', scale: 0.8, rotate: 10 },
        { type: 'streamer', id: 'st1', color: '#EC4899', x: '20%', y: '2%', rotate: 20 },
        { type: 'star', id: 's2', color: '#F59E0B', x: '30%', y: '0%', scale: 1.2, rotate: -5 },
        { type: 'star', id: 's3', color: '#10B981', x: '45%', y: '1%', scale: 0.6, rotate: 30 },
        { type: 'streamer', id: 'st2', color: '#EF4444', x: '60%', y: '2%', rotate: -15 },
        { type: 'star', id: 's4', color: '#6366F1', x: '75%', y: '0%', scale: 1, rotate: 0 },
        { type: 'star', id: 's5', color: '#3B82F6', x: '90%', y: '1%', scale: 0.9, rotate: -20 },
        // Bottom
        { type: 'star', id: 's6', color: '#EC4899', x: '8%', y: '95%', scale: 0.7, rotate: 190 },
        { type: 'streamer', id: 'st3', color: '#10B981', x: '22%', y: '96%', rotate: 160 },
        { type: 'star', id: 's7', color: '#EF4444', x: '35%', y: '94%', scale: 1.1, rotate: 185 },
        { type: 'star', id: 's8', color: '#F59E0B', x: '50%', y: '95%', scale: 0.8, rotate: 210 },
        { type: 'streamer', id: 'st4', color: '#3B82F6', x: '65%', y: '96%', rotate: 200 },
        { type: 'star', id: 's9', color: '#10B981', x: '80%', y: '94%', scale: 1, rotate: 180 },
        { type: 'star', id: 's10', color: '#6366F1', x: '92%', y: '95%', scale: 0.9, rotate: 160 },
        // Left
        { type: 'star', id: 's11', color: '#EF4444', x: '1%', y: '15%', scale: 0.9, rotate: -80 },
        { type: 'streamer', id: 'st5', color: '#10B981', x: '2%', y: '30%', rotate: -70 },
        { type: 'star', id: 's12', color: '#3B82F6', x: '0%', y: '45%', scale: 1.2, rotate: -95 },
        { type: 'star', id: 's13', color: '#F59E0B', x: '1%', y: '65%', scale: 0.7, rotate: -110 },
        { type: 'streamer', id: 'st6', color: '#EC4899', x: '2%', y: '80%', rotate: -100 },
        // Right
        { type: 'star', id: 's14', color: '#10B981', x: '95%', y: '12%', scale: 1, rotate: 80 },
        { type: 'streamer', id: 'st7', color: '#EF4444', x: '96%', y: '28%', rotate: 70 },
        { type: 'star', id: 's15', color: '#6366F1', x: '94%', y: '48%', scale: 1.1, rotate: 95 },
        { type: 'star', id: 's16', color: '#3B82F6', x: '95%', y: '68%', scale: 0.8, rotate: 110 },
        { type: 'streamer', id: 'st8', color: '#F59E0B', x: '96%', y: '82%', rotate: 100 },
    ];

    return (
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            {items.map(item => {
                if(item.type === 'star') {
                    return <StarIcon key={item.id} className="absolute w-8 h-8" style={{ color: item.color, left: item.x, top: item.y, transform: `scale(${item.scale}) rotate(${item.rotate}deg)` }} />;
                }
                if(item.type === 'streamer') {
                    return (
                        <svg key={item.id} className="absolute w-10 h-6" style={{ left: item.x, top: item.y, transform: `rotate(${item.rotate}deg)` }}>
                           <FestiveStreamer id={item.id} color={item.color} />
                        </svg>
                    )
                }
                return null;
            })}
        </div>
    );
};

export const ChristmasTreeIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L3.5 13h3.5v7h4v-7h3v7h4v-7h3.5L12 2z"/>
  </svg>
);

export const NewYearIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M11.5 2C11.22 2 11 2.22 11 2.5V4h2V2.5c0-.28-.22-.5-.5-.5h-1zM6.05 4.94L4.64 3.53l-1.41 1.41L4.64 6.36l1.41-1.42zM2 11.5C2 11.22 2.22 11 2.5 11H4v2H2.5c-.28 0-.5-.22-.5-.5v-1zm18 0c0 .28.22.5.5.5H22v-2h-1.5c-.28 0-.5.22-.5.5v1zm-3.47 4.61l1.41 1.41 1.41-1.41-1.41-1.41-1.41 1.41zM4.94 17.95l1.41 1.41L7.76 18l-1.41-1.41-1.41 1.41zM11.5 20c.28 0 .5.22.5.5V22h-2v-1.5c0-.28.22-.5.5-.5h1zm6.97-14.47l-1.41-1.41L18.47 2.7l1.41 1.41-1.41 1.42z"/>
  </svg>
);

export const HalloweenPumpkinIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M21 11c0-4.42-3.58-8-8-8H11C6.58 3 3 6.58 3 11v2c0 4.42 3.58 8 8 8h1c4.42 0 8-3.58 8-8v-2zm-11 5c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm6 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-3-10h2v3h-2V6z"/>
  </svg>
);
