import React from 'react';

const ResultCard = ({ name, correct, wrong, score, total, passed }) => {
    const percentage = Math.round((score / total) * 100);

    return (
        <div
            style={{
                maxWidth: '400px',
                margin: '30px auto',
                backgroundColor: 'white',
                borderRadius: '20px',
                padding: '32px',
                boxShadow: '0 15px 40px rgba(0,0,0,0.1)',
                textAlign: 'center',
                animation: 'slideUp 0.6s ease',
            }}
        >
            <style>{`@keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }`}</style>
            {passed ? (
                <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🎉</div>
            ) : (
                <div style={{ fontSize: '3rem', marginBottom: '10px' }}>😞</div>
            )}
            <h2 style={{ color: '#0F172A' }}>Exam Completed</h2>
            <p style={{ color: '#64748B' }}>{name}</p>
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '24px',
                    margin: '20px 0',
                }}
            >
                <div>
                    <div style={{ fontSize: '2rem', fontWeight: 700, color: '#16A34A' }}>{correct}</div>
                    <div style={{ color: '#64748B' }}>Correct</div>
                </div>
                <div>
                    <div style={{ fontSize: '2rem', fontWeight: 700, color: '#DC2626' }}>{wrong}</div>
                    <div style={{ color: '#64748B' }}>Wrong</div>
                </div>
                <div>
                    <div style={{ fontSize: '2rem', fontWeight: 700, color: '#2563EB' }}>{percentage}%</div>
                    <div style={{ color: '#64748B' }}>Score</div>
                </div>
            </div>
            <div
                style={{
                    marginTop: '20px',
                    padding: '12px 24px',
                    borderRadius: '30px',
                    backgroundColor: passed ? '#DCFCE7' : '#FEE2E2',
                    color: passed ? '#166534' : '#991B1B',
                    fontWeight: 700,
                    fontSize: '1.2rem',
                }}
            >
                {passed ? 'PASS' : 'FAIL'}
            </div>
        </div>
    );
};

export default ResultCard;