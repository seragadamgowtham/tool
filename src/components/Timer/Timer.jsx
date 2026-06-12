import React from 'react';

const Timer = ({ seconds }) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    const isLow = seconds <= 60;

    return (
        <div
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: isLow ? '#FEE2E2' : '#F1F5F9',
                padding: '8px 16px',
                borderRadius: '30px',
                color: isLow ? '#DC2626' : '#0F172A',
                fontWeight: 600,
                fontSize: '1.2rem',
            }}
        >
            <span>⏱</span>
            <span>{String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}</span>
        </div>
    );
};

export default Timer;