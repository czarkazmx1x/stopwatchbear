import { useState, useRef, useCallback } from 'react';

export const useCountdown = (initialTime: number = 0) => {
    const [timeRemaining, setTimeRemaining] = useState(initialTime);
    const [isRunning, setIsRunning] = useState(false);
    
    const animationFrameIdRef = useRef<number | null>(null);
    const endTimeRef = useRef<number>(0);
    const initialDurationRef = useRef(initialTime);

    const animate = useCallback(() => {
        const newTime = endTimeRef.current - Date.now();
        if (newTime <= 0) {
            setTimeRemaining(0);
            setIsRunning(false);
            if(animationFrameIdRef.current) {
              cancelAnimationFrame(animationFrameIdRef.current)
            };
            animationFrameIdRef.current = null;
        } else {
            setTimeRemaining(newTime);
            animationFrameIdRef.current = requestAnimationFrame(animate);
        }
    }, []);

    const start = useCallback(() => {
        if (!isRunning && timeRemaining > 0) {
            setIsRunning(true);
            endTimeRef.current = Date.now() + timeRemaining;
            animationFrameIdRef.current = requestAnimationFrame(animate);
        }
    }, [isRunning, timeRemaining, animate]);

    const stop = useCallback(() => {
        if (isRunning && animationFrameIdRef.current) {
            cancelAnimationFrame(animationFrameIdRef.current);
            animationFrameIdRef.current = null;
            setIsRunning(false);
        }
    }, [isRunning]);

    const reset = useCallback(() => {
        if (animationFrameIdRef.current) {
            cancelAnimationFrame(animationFrameIdRef.current);
            animationFrameIdRef.current = null;
        }
        setIsRunning(false);
        setTimeRemaining(initialDurationRef.current);
    }, []);

    const setDuration = useCallback((durationInMs: number) => {
        if (!isRunning) {
            initialDurationRef.current = durationInMs;
            setTimeRemaining(durationInMs);
        }
    }, [isRunning]);

    // Use 'time' for consistency with useStopwatch hook
    return { time: timeRemaining, isRunning, start, stop, reset, setDuration };
};
