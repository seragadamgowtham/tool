import React, { useState, useEffect } from 'react';

const Admin = () => {
    const [results, setResults] = useState([]);
    const [search, setSearch] = useState('');

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem('examResults') || '[]');
        setResults(stored);
    }, []);

    const filtered = results.filter((r) =>
        r.name?.toLowerCase().includes(search.toLowerCase()) ||
        r.roll?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#F1F5F9', padding: '30px' }}>
            <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                <h1 style={{ color: '#0F172A', marginBottom: '20px' }}>📊 Admin Dashboard</h1>
                <div style={{ display: 'flex', gap: '20px', marginBottom: '30px', flexWrap: 'wrap' }}>
                    <div style={statCardStyle}>
                        <h3>Total Students</h3>
                        <p style={{ fontSize: '2rem' }}>{results.length}</p>
                    </div>
                    <div style={statCardStyle}>
                        <h3>Passed</h3>
                        <p style={{ fontSize: '2rem', color: '#16A34A' }}>{results.filter(r => r.passed).length}</p>
                    </div>
                    <div style={statCardStyle}>
                        <h3>Failed</h3>
                        <p style={{ fontSize: '2rem', color: '#DC2626' }}>{results.filter(r => !r.passed).length}</p>
                    </div>
                </div>
                <input
                    type="text"
                    placeholder="Search by name or roll number"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{
                        width: '100%',
                        padding: '12px',
                        borderRadius: '12px',
                        border: '2px solid #CBD5E1',
                        marginBottom: '20px',
                        fontSize: '1rem',
                    }}
                />
                <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '20px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }}>
                    {filtered.map((r, idx) => (
                        <div key={idx} style={{ borderBottom: '1px solid #E2E8F0', padding: '12px 0', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                            <div><strong>{r.name}</strong> ({r.roll})</div>
                            <div>Score: {r.score}/{r.total} ({Math.round((r.score / r.total) * 100)}%)</div>
                            <div style={{ color: r.passed ? '#16A34A' : '#DC2626', fontWeight: 600 }}>{r.passed ? 'PASS' : 'FAIL'}</div>
                            <div style={{ width: '100%', marginTop: '6px', fontSize: '0.85rem', color: '#64748B' }}>
                                Correct: {r.correct} | Wrong: {r.wrong}
                                <br />
                                <details>
                                    <summary>View Answers</summary>
                                    <pre style={{ fontSize: '0.8rem' }}>{JSON.stringify(r.answers, null, 2)}</pre>
                                </details>
                            </div>
                        </div>
                    ))}
                    {filtered.length === 0 && <p style={{ color: '#64748B', textAlign: 'center' }}>No results found.</p>}
                </div>
            </div>
        </div>
    );
};

const statCardStyle = {
    flex: 1,
    minWidth: '150px',
    backgroundColor: 'white',
    borderRadius: '16px',
    padding: '20px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
    textAlign: 'center',
};

export default Admin;