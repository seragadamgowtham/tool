import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CameraPermission from '../components/Camera/CameraPermission';

const CameraCheck = () => {
    const [stream, setStream] = useState(null);
    const navigate = useNavigate();

    const handlePermission = (mediaStream) => setStream(mediaStream);

    const startExam = () => {
        // Save stream reference if needed (we'll pass it via context or localStorage)
        // Actually we'll re-request camera in Exam page; or we can store stream in a global object.
        // Simpler: just navigate, Exam page will re-request camera.
        navigate('/exam');
    };

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#F8FAFC', padding: '40px 20px', textAlign: 'center' }}>
            <div style={{ maxWidth: '500px', margin: '0 auto', backgroundColor: 'white', borderRadius: '20px', padding: '32px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
                <h2 style={{ color: '#0F172A' }}>📸 Camera Check</h2>
                <p style={{ color: '#64748B', marginBottom: '20px' }}>
                    Please allow camera access when prompted.
                </p>
                <CameraPermission onPermissionGranted={handlePermission} />
                <button
                    onClick={startExam}
                    style={{
                        marginTop: '20px',
                        padding: '14px 32px',
                        backgroundColor: '#2563EB',
                        color: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        fontWeight: 600,
                        fontSize: '1rem',
                        cursor: 'pointer',
                    }}
                >
                    Proceed to Exam
                </button>
            </div>
        </div>
    );
};

export default CameraCheck;