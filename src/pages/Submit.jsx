import React from 'react';
import { useNavigate } from 'react-router-dom';

const Submit = () => {
    const navigate = useNavigate();
    // This page can be used as an intermediate confirmation if needed.
    // For simplicity, redirect to result.
    React.useEffect(() => {
        navigate('/result');
    }, []);
    return null;
};

export default Submit;