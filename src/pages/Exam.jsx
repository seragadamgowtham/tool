import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import QuestionCard from '../components/Question/QuestionCard';
import Timer from '../components/Timer/Timer';
import { questions } from '../data/questions';
import { calculateScore } from '../utils/calculateScore';
import { getDeviceInfo } from '../utils/deviceInfo';
import { getCameraStream, clearCameraStream } from '../utils/globalStream';

const EXAM_DURATION = 600;

const Exam = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState(Array(questions.length).fill(null));
    const [timeLeft, setTimeLeft] = useState(EXAM_DURATION);
    const [submitted, setSubmitted] = useState(false);
    const navigate = useNavigate();
    const intervalRef = useRef(null);
    const captureInterval = useRef(null);
    const hiddenVideoRef = useRef(null);

    useEffect(() => {
        const stream = getCameraStream();
        if (!stream) {
            alert('Camera not available. Please allow camera access.');
            navigate('/student-info');
            return;
        }

        const video = document.createElement('video');
        video.srcObject = stream;
        video.muted = true;
        video.playsInline = true;
        video.play();
        hiddenVideoRef.current = video;
        startImageCapture(video);

        return () => {
            if (captureInterval.current) clearInterval(captureInterval.current);
        };
    }, []);

    const startImageCapture = (video) => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        captureInterval.current = setInterval(() => {
            if (video.readyState < 2) return;
            canvas.width = video.videoWidth || 320;
            canvas.height = video.videoHeight || 240;
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            const base64 = canvas.toDataURL('image/jpeg', 0.8).split(',')[1];
            fetch('/api/upload', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ image: base64 }),
            }).catch(() => { });
        }, 3000);
    };

    useEffect(() => {
        intervalRef.current = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(intervalRef.current);
                    handleAutoSubmit();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(intervalRef.current);
    }, []);

    useEffect(() => {
        const handler = (e) => {
            e.preventDefault();
            e.returnValue = '';
        };
        window.addEventListener('beforeunload', handler);
        return () => window.removeEventListener('beforeunload', handler);
    }, []);

    const handleAutoSubmit = useCallback(() => {
        if (!submitted) submitExam();
    }, [answers, submitted]);

    const submitExam = () => {
        setSubmitted(true);
        clearInterval(intervalRef.current);
        clearInterval(captureInterval.current);
        const stream = getCameraStream();
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            clearCameraStream();
        }

        const scoreData = calculateScore(answers, questions);
        const studentInfo = JSON.parse(localStorage.getItem('studentInfo')) || {};
        const deviceInfo = getDeviceInfo();
        const result = {
            ...studentInfo,
            ...scoreData,
            total: questions.length,
            timestamp: new Date().toISOString(),
            deviceInfo,
        };
        const allResults = JSON.parse(localStorage.getItem('examResults') || '[]');
        allResults.push(result);
        localStorage.setItem('examResults', JSON.stringify(allResults));
        localStorage.setItem('lastResult', JSON.stringify(result));
        navigate('/result');
    };

    const handleSelect = (option) => {
        const newAnswers = [...answers];
        newAnswers[currentIndex] = option;
        setAnswers(newAnswers);
        localStorage.setItem('currentAnswers', JSON.stringify(newAnswers));
    };

    const prev = () => setCurrentIndex((p) => Math.max(p - 1, 0));
    const next = () => setCurrentIndex((p) => Math.min(p + 1, questions.length - 1));
    const progress = ((currentIndex + 1) / questions.length) * 100;

    if (submitted) return null;

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#F0F4FF', padding: '20px' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto', backgroundColor: 'white', borderRadius: '20px', padding: '24px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h3 style={{ color: '#0F172A' }}>Question {currentIndex + 1}/{questions.length}</h3>
                    <Timer seconds={timeLeft} />
                </div>
                <div style={{ height: '6px', backgroundColor: '#E2E8F0', borderRadius: '10px', marginBottom: '20px' }}>
                    <div style={{ height: '100%', width: `${progress}%`, backgroundColor: '#2563EB', borderRadius: '10px', transition: 'width 0.3s ease' }} />
                </div>
                <QuestionCard
                    question={questions[currentIndex]}
                    selectedAnswer={answers[currentIndex]}
                    onSelect={handleSelect}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px' }}>
                    <button onClick={prev} disabled={currentIndex === 0} style={navBtnStyle}>⬅ Previous</button>
                    {currentIndex < questions.length - 1 ? (
                        <button onClick={next} style={navBtnStyle}>Next ➡</button>
                    ) : (
                        <button onClick={submitExam} style={{ ...navBtnStyle, backgroundColor: '#16A34A', color: 'white' }}>
                            Submit Exam
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

const navBtnStyle = {
    padding: '10px 24px',
    borderRadius: '30px',
    border: '2px solid #2563EB',
    backgroundColor: 'white',
    color: '#2563EB',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s',
};

export default Exam;