export const calculateScore = (userAnswers, questions) => {
    let correct = 0;
    let wrong = 0;
    const details = userAnswers.map((ans, idx) => {
        const isCorrect = ans === questions[idx].answer;
        if (isCorrect) correct++; else if (ans !== null) wrong++;
        return { question: questions[idx].question, selected: ans, correctAns: questions[idx].answer, isCorrect };
    });
    const passed = correct >= 7;
    return { correct, wrong, score: correct, passed, answers: details };
};