import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';

function Stub({ title }) {
  return <div style={{ padding: '2rem', textAlign: 'center' }}><h1>{title}</h1><p>Route stub.</p></div>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/student/login" element={<Stub title="Student Login" />} />
      <Route path="/student/signup" element={<Stub title="Student Sign Up" />} />
      <Route path="/student/dashboard" element={<Stub title="Student Dashboard" />} />
      <Route path="/student/jobs" element={<Stub title="Student Jobs" />} />
      <Route path="/student/profile" element={<Stub title="Student Profile" />} />
      <Route path="/business/login" element={<Stub title="Business Login" />} />
      <Route path="/business/signup" element={<Stub title="Business Sign Up" />} />
      <Route path="/business/onboarding" element={<Stub title="Business Onboarding" />} />
      <Route path="/business/dashboard" element={<Stub title="Business Dashboard" />} />
      <Route path="/business/post" element={<Stub title="Post a Job" />} />
      <Route path="/business/applicants" element={<Stub title="Business Applicants" />} />
      <Route path="*" element={<Landing />} />
    </Routes>
  );
}
