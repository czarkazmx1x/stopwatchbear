
import { useState, useRef, useCallback } from 'react';

export const useStopwatch = () => {
    const [time, setTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    
    const animationFrameIdRef = useRef<number | null>(null);
    const startTimeRef = useRef<number>(0);

    const animate = useCallback(() => {
        setTime(Date.now() - startTimeRef.current);
        animationFrameIdRef.current = requestAnimationFrame(animate);
    }, []);

    const start = useCallback(() => {
        if (!isRunning) {
            setIsRunning(true);
            startTimeRef.current = Date.now() - time;
            animationFrameIdRef.current = requestAnimationFrame(animate);
        }
    }, [isRunning, time, animate]);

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
        setTime(0);
    }, []);

    return { time, isRunning, start, stop, reset };
};
