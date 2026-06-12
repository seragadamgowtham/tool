import { useState, useEffect, useRef } from 'react';

export const useTimer = (initialSeconds, onTimeUp) => {
    const [seconds, setSeconds] = useState(initialSeconds);
    const onTimeUpRef = useRef(onTimeUp);

    useEffect(() => {
        onTimeUpRef.current = onTimeUp;
    }, [onTimeUp]);

    useEffect(() => {
        if (seconds <= 0) return;
        const id = setInterval(() => {
            setSeconds((prev) => {
                if (prev <= 1) {
                    clearInterval(id);
                    if (onTimeUpRef.current) onTimeUpRef.current();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(id);
    }, []);

    return seconds;
};