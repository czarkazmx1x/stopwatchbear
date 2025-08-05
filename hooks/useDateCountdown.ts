import { useState, useEffect } from 'react';

const calculateTimeLeft = (targetDate: Date) => {
    const difference = +targetDate - +new Date();
    
    if (difference <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0, hasEnded: true };
    }

    return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        hasEnded: false,
    };
};

export const useDateCountdown = (targetDate: Date) => {
    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(targetDate));

    useEffect(() => {
        setTimeLeft(calculateTimeLeft(targetDate));
        
        const timer = setInterval(() => {
            const newTimeLeft = calculateTimeLeft(targetDate);
            setTimeLeft(newTimeLeft);
            if (newTimeLeft.hasEnded) {
                clearInterval(timer);
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [targetDate]);

    return timeLeft;
};
