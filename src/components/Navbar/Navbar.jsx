import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const styles = {
    nav: {
        backgroundColor: '#0F172A',
        padding: '12px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        color: 'white',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    },
    logo: { display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' },
    logoImg: { height: '40px' },
    title: { fontSize: '1.4rem', fontWeight: 700, letterSpacing: '0.5px' },
};

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <nav style={styles.nav}>
            <div style={styles.logo} onClick={() => navigate('/')}>
                <img src="/logo.png" alt="Logo" style={styles.logoImg} />
                <span style={styles.title}>Campish Exam Proctor</span>
            </div>
            {location.pathname === '/' && (
                <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>AI‑Powered Proctoring</div>
            )}
        </nav>
    );
};

export default Navbar;