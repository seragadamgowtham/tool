import React from 'react';

const OptionButton = ({ option, isSelected, onClick }) => {
    return (
        <button
            onClick={onClick}
            style={{
                padding: '14px 20px',
                borderRadius: '12px',
                border: `2px solid ${isSelected ? '#2563EB' : '#E2E8F0'}`,
                backgroundColor: isSelected ? '#EBF2FF' : 'white',
                color: '#0F172A',
                fontWeight: 500,
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: isSelected ? '0 4px 12px rgba(37,99,235,0.2)' : 'none',
            }}
        >
            {option}
        </button>
    );
};

export default OptionButton;