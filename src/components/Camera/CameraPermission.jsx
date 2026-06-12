import React, { useState, useEffect } from 'react';
import CameraPreview from './CameraPreview';

const CameraPermission = ({ onPermissionGranted }) => {
    const [stream, setStream] = useState(null);
    const [error, setError] = useState(null);
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        // Automatically request camera access (browser will show native prompt)
        navigator.mediaDevices
            .getUserMedia({ video: true, audio: false })
            .then((mediaStream) => {
                setStream(mediaStream);
                setChecking(false);
                if (onPermissionGranted) onPermissionGranted(mediaStream);
            })
            .catch((err) => {
                setError('Camera access denied. Please allow camera in your browser settings.');
                setChecking(false);
            });
    }, []);

    return (
        <div style={{ textAlign: 'center', padding: '20px' }}>
            {checking && <p style={{ color: '#2563EB' }}>Requesting camera permission…</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {stream && (
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
                    <CameraPreview stream={stream} muted />
                </div>
            )}
        </div>
    );
};

export default CameraPermission;