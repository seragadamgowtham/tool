import { useState } from 'react';
import { questions } from '../data/questions';

export const useExam = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState(Array(questions.length).fill(null));

    const selectAnswer = (option) => {
        const updated = [...answers];
        updated[currentIndex] = option;
        setAnswers(updated);
    };

    const goNext = () => setCurrentIndex((prev) => Math.min(prev + 1, questions.length - 1));
    const goPrev = () => setCurrentIndex((prev) => Math.max(prev - 1, 0));

    return { currentIndex, answers, selectAnswer, goNext, goPrev, total: questions.length };
};