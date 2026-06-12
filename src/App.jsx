import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/Home';
import Instructions from './pages/Instructions';
import StudentInfo from './pages/StudentInfo';
import CameraCheck from './pages/CameraCheck';
import Exam from './pages/Exam';
import Submit from './pages/Submit';
import Result from './pages/Result';
import Admin from './pages/Admin';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/instructions" element={<Instructions />} />
        <Route path="/student-info" element={<StudentInfo />} />
        <Route path="/camera-check" element={<CameraCheck />} />
        <Route path="/exam" element={<Exam />} />
        <Route path="/submit" element={<Submit />} />
        <Route path="/result" element={<Result />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  );
}

export default App;