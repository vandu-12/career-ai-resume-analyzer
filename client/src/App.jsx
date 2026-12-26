import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
import Signup from './pages/Signup.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ResumeAnalyzer from './pages/ResumeAnalyzer.jsx';
import SkillAnalyzer from './pages/SkillAnalyzer.jsx';
import CareerGuidance from './pages/CareerGuidance.jsx';
import InterviewPrep from './pages/InterviewPrep.jsx';

export default function App() {
  const navigate = useNavigate();
  const loggedIn = !!localStorage.getItem('token');
  const guard = (page) => (loggedIn ? page : <Navigate to="/login" />);
  const logout = () => { localStorage.removeItem('token'); navigate('/login'); };

  return (
    <>
      <nav>
        <b>Career-AI</b>
        {loggedIn && <>
          <Link to="/">Dashboard</Link><Link to="/resume">Resume</Link><Link to="/skills">Skills</Link>
          <Link to="/career">Career</Link><Link to="/interview">Interview</Link>
          <button onClick={logout}>Logout</button>
        </>}
      </nav>
      <main>
        <Routes>
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/" element={guard(<Dashboard />)} />
          <Route path="/resume" element={guard(<ResumeAnalyzer />)} />
          <Route path="/skills" element={guard(<SkillAnalyzer />)} />
          <Route path="/career" element={guard(<CareerGuidance />)} />
          <Route path="/interview" element={guard(<InterviewPrep />)} />
        </Routes>
      </main>
    </>
  );
}
