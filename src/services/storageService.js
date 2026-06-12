const STORAGE_KEYS = {
    STUDENT_INFO: 'studentInfo',
    EXAM_RESULTS: 'examResults',
    ANSWERS: 'currentAnswers',
};

export const saveToLocal = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
};

export const getFromLocal = (key) => {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
};

export { STORAGE_KEYS };