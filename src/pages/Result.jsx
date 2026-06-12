import React, { useEffect, useState } from 'react';
import ResultCard from '../components/Result/ResultCard';

const Result = () => {
    const [result, setResult] = useState(null);

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem('lastResult'));
        setResult(data);
    }, []);

    if (!result) return <div style={{ textAlign: 'center', padding: '40px' }}>Loading result...</div>;

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#F8FAFC', padding: '40px 20px' }}>
            <ResultCard
                name={result.name}
                correct={result.correct}
                wrong={result.wrong}
                score={result.score}
                total={result.total}
                passed={result.passed}
            />
        </div>
    );
};

export default Result;