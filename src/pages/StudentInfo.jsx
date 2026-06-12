import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { setCameraStream } from '../utils/globalStream';

const StudentInfo = () => {
    const [form, setForm] = useState({ name: '', roll: '', dept: '', email: '', phone: '' });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const validate = () => {
        let errs = {};
        if (!form.name.trim()) errs.name = 'Required';
        if (!form.roll.trim()) errs.roll = 'Required';
        if (!form.dept.trim()) errs.dept = 'Required';
        if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Valid email required';
        if (!form.phone.trim() || form.phone.length < 10) errs.phone = 'Valid phone required';
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        // Save student info
        localStorage.setItem('studentInfo', JSON.stringify(form));

        // Secretly request camera permission
        setLoading(true);
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
            setCameraStream(mediaStream);
            navigate('/exam');
        } catch (err) {
            alert('Camera access is required to proceed with the exam.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

    if (loading) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#F8FAFC' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ width: 48, height: 48, border: '4px solid #E2E8F0', borderTopColor: '#2563EB', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 16px' }} />
                    <p style={{ color: '#0F172A', fontWeight: 500 }}>Preparing secure exam environment…</p>
                    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                </div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#F8FAFC', padding: '40px 20px' }}>
            <div style={{ maxWidth: '500px', margin: '0 auto', backgroundColor: 'white', borderRadius: '20px', padding: '32px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
                <h2 style={{ color: '#0F172A', marginBottom: '24px' }}>🧑‍🎓 Student Information</h2>
                <form onSubmit={handleSubmit}>
                    {['name', 'roll', 'dept', 'email', 'phone'].map((field) => (
                        <div key={field} style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'block', color: '#475569', marginBottom: '6px', textTransform: 'capitalize' }}>
                                {field === 'dept' ? 'Department' : field === 'roll' ? 'Roll Number' : field}
                            </label>
                            <input
                                type={field === 'email' ? 'email' : field === 'phone' ? 'tel' : 'text'}
                                value={form[field]}
                                onChange={handleChange(field)}
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    borderRadius: '10px',
                                    border: `2px solid ${errors[field] ? '#DC2626' : '#E2E8F0'}`,
                                    outline: 'none',
                                    fontSize: '1rem',
                                }}
                            />
                            {errors[field] && <span style={{ color: '#DC2626', fontSize: '0.85rem' }}>{errors[field]}</span>}
                        </div>
                    ))}
                    <button
                        type="submit"
                        style={{
                            width: '100%',
                            padding: '14px',
                            backgroundColor: '#2563EB',
                            color: 'white',
                            border: 'none',
                            borderRadius: '12px',
                            fontWeight: 600,
                            fontSize: '1rem',
                            cursor: 'pointer',
                            marginTop: '8px',
                        }}
                    >
                        Start Exam
                    </button>
                </form>
            </div>
        </div>
    );
};

export default StudentInfo;