import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Instructions = () => {
    const [accepted, setAccepted] = useState(false);
    const navigate = useNavigate();

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#F8FAFC', padding: '40px 20px' }}>
            <div
                style={{
                    maxWidth: '600px',
                    margin: '0 auto',
                    backgroundColor: 'white',
                    borderRadius: '20px',
                    padding: '32px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                }}
            >
                <h2 style={{ color: '#0F172A', marginBottom: '20px' }}>📋 Examination Rules</h2>
                <ul style={{ color: '#334155', lineHeight: '2', paddingLeft: '20px' }}>
                    <li>Total Questions: <strong>10</strong></li>
                    <li>Passing Marks: <strong>7 Correct Answers</strong></li>
                    <li>Duration: <strong>10 Minutes</strong></li>
                    <li>Do not switch tabs or refresh the page</li>
                    <li>Submit before the timer ends</li>
                </ul>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '24px', color: '#0F172A' }}>
                    <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} />
                    I have read and accept all the instructions
                </label>
                <button
                    disabled={!accepted}
                    onClick={() => navigate('/student-info')}
                    style={{
                        marginTop: '24px',
                        width: '100%',
                        padding: '14px',
                        backgroundColor: accepted ? '#2563EB' : '#CBD5E1',
                        color: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        fontWeight: 600,
                        fontSize: '1rem',
                        cursor: accepted ? 'pointer' : 'not-allowed',
                        transition: 'all 0.2s',
                    }}
                >
                    Continue
                </button>
            </div>
        </div>
    );
};

export default Instructions;