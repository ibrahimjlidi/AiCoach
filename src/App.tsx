import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import MainLayout from './layouts/MainLayout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CVAnalysis from './pages/CVAnalysis';
import Recommendations from './pages/Recommendations';
import Roadmap from './pages/Roadmap';
import Chatbot from './pages/Chatbot';
import Profile from './pages/Profile';
import BrowseCourses from './pages/BrowseCourses';
import MyLearning from './pages/MyLearning';
import SkillAssessment from './pages/SkillAssessment';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <MainLayout>
              <Dashboard />
            </MainLayout>
          }
        />
        <Route
          path="/cv-analysis"
          element={
            <MainLayout>
              <CVAnalysis />
            </MainLayout>
          }
        />
        <Route
          path="/recommendations"
          element={
            <MainLayout>
              <Recommendations />
            </MainLayout>
          }
        />
        <Route
          path="/roadmap"
          element={
            <MainLayout>
              <Roadmap />
            </MainLayout>
          }
        />
        <Route
          path="/chatbot"
          element={
            <MainLayout>
              <Chatbot />
            </MainLayout>
          }
        />
        <Route
          path="/profile"
          element={
            <MainLayout>
              <Profile />
            </MainLayout>
          }
        />
        <Route
          path="/browse-courses"
          element={
            <MainLayout>
              <BrowseCourses />
            </MainLayout>
          }
        />
        <Route
          path="/my-learning"
          element={
            <MainLayout>
              <MyLearning />
            </MainLayout>
          }
        />
        <Route
          path="/skill-assessment"
          element={
            <MainLayout>
              <SkillAssessment />
            </MainLayout>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
