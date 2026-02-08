import { useState, useEffect } from 'react';

export const useDayNightToggle = (intervalMs = 2000) => {
    const [isDay, setIsDay] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            setIsDay(prev => !prev);
        }, intervalMs);

        return () => clearInterval(interval);
    }, [intervalMs]);

    const toggleManual = () => {
        setIsDay(prev => !prev);
    };

    return { isDay, toggleManual };
};
