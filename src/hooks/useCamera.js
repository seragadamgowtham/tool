import { useState, useEffect, useRef } from 'react';

export const useCamera = () => {
    const [stream, setStream] = useState(null);
    const [error, setError] = useState(null);
    const videoRef = useRef(null);

    useEffect(() => {
        navigator.mediaDevices.getUserMedia({ video: true, audio: false })
            .then((mediaStream) => {
                setStream(mediaStream);
                if (videoRef.current) {
                    videoRef.current.srcObject = mediaStream;
                }
            })
            .catch((err) => setError(err.message));
        return () => {
            if (stream) stream.getTracks().forEach(track => track.stop());
        };
    }, []);

    return { stream, error, videoRef };
};