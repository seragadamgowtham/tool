import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div
            style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#F8FAFC',
                padding: '20px',
            }}
        >
            <style>{`
        @keyframes float { 0%{transform:translateY(0)} 50%{transform:translateY(-10px)} 100%{transform:translateY(0)} }
      `}</style>
            <div
                style={{
                    backgroundColor: 'white',
                    borderRadius: '24px',
                    padding: '48px 40px',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.08)',
                    textAlign: 'center',
                    maxWidth: '500px',
                    width: '100%',
                    animation: 'float 3s ease-in-out infinite',
                }}
            >
                <img src="/logo.png" alt="Logo" style={{ height: '80px', marginBottom: '20px' }} />
                <h1 style={{ color: '#0F172A', fontSize: '2rem', marginBottom: '10px' }}>
                    Online Examination System
                </h1>
                <p style={{ color: '#64748B', marginBottom: '30px' }}>
                    AI‑Based Proctoring & Secure Assessment Platform
                </p>
                <button
                    onClick={() => navigate('/instructions')}
                    style={{
                        backgroundColor: '#2563EB',
                        color: 'white',
                        border: 'none',
                        padding: '14px 36px',
                        borderRadius: '30px',
                        fontSize: '1.1rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        boxShadow: '0 8px 20px rgba(37,99,235,0.3)',
                    }}
                >
                    Start Exam
                </button>
            </div>
        </div>
    );
};

export default Home;