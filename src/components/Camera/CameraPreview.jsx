import React, { useRef, useEffect } from 'react';

const CameraPreview = ({ stream, muted = false }) => {
    const videoRef = useRef(null);

    useEffect(() => {
        if (videoRef.current && stream) {
            videoRef.current.srcObject = stream;
        }
    }, [stream]);

    return (
        <div
            style={{
                width: '200px',
                height: '150px',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                border: '2px solid #2563EB',
                backgroundColor: '#000',
            }}
        >
            <video
                ref={videoRef}
                autoPlay
                playsInline
                muted={muted}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
        </div>
    );
};

export default CameraPreview;