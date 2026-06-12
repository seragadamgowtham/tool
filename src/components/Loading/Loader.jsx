import React from 'react';

const Loader = () => {
    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '200px' }}>
            <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
            <div
                style={{
                    width: '48px',
                    height: '48px',
                    border: '4px solid #E2E8F0',
                    borderTopColor: '#2563EB',
                    borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite',
                }}
            />
        </div>
    );
};

export default Loader;