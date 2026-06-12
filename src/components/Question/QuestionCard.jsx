import React from 'react';
import OptionButton from './OptionButton';

const QuestionCard = ({ question, selectedAnswer, onSelect }) => {
    return (
        <div
            style={{
                backgroundColor: 'white',
                borderRadius: '16px',
                padding: '24px',
                boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
                animation: 'fadeIn 0.4s ease',
            }}
        >
            <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }`}</style>
            <h3 style={{ color: '#0F172A', marginBottom: '20px' }}>
                {question.id}. {question.question}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {question.options.map((option, idx) => (
                    <OptionButton
                        key={idx}
                        option={option}
                        isSelected={selectedAnswer === option}
                        onClick={() => onSelect(option)}
                    />
                ))}
            </div>
        </div>
    );
};

export default QuestionCard;