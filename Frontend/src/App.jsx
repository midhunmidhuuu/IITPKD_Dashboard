import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

import Login from './components/Login';
import Home from './components/Home';
import HomePage from './components/HomePage';
import PeopleCampus from './components/PeopleCampus';
import Research from './components/Research';
import Education from './components/Education';
import IndustryConnect from './components/IndustryConnect';
import InnovationEntrepreneurship from './components/InnovationEntrepreneurship';
import OutreachExtension from './components/OutreachExtension';
import Profile from './components/Profile';
import UploadForm from './components/UploadForm';

import AcademicSection from './components/AcademicSection';
import AdministrativeSection from './components/AdministrativeSection';
import IgrcSection from './components/IgrcSection';
import IccSection from './components/IccSection';
import EwdSection from './components/EwdSection';
import IarSection from './components/IarSection';
import PlacementSection from './components/PlacementSection';
import EducationAcademicSection from './components/EducationAcademicSection';

import ResearchIcsrSection from './components/ResearchIcsrSection';
import ResearchAdministrativeSection from './components/ResearchAdministrativeSection';
import ResearchLibrarySection from './components/ResearchLibrarySection';

import InnovationSection from './components/InnovationSection';
import IcsrSection from './components/IcsrSection';
import ConclaveSection from './components/ConclaveSection';
import OpenHouseSection from './components/OpenHouseSection';
import NptelSection from './components/NptelSection';
import UbaSection from './components/UbaSection';

/* ✅ IMPORTANT: CreateUser import */
import CreateUser from './components/CreateUser';

/* ✅ ProtectedRoute OUTSIDE App */
const ProtectedRoute = ({ token, children }) => {
  return token ? children : <Navigate to="/login" replace />;
};

function App() {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  /* Load token & user from localStorage */
  useEffect(() => {
    const storedToken = localStorage.getItem('authToken');
    const storedUser = localStorage.getItem('authUser');

    if (storedToken) {
      setToken(storedToken);
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    }
  }, []);

  /* Login success handler */
  const handleLoginSuccess = (receivedToken, receivedUser) => {
    setToken(receivedToken);
    setUser(receivedUser);
    localStorage.setItem('authToken', receivedToken);
    localStorage.setItem('authUser', JSON.stringify(receivedUser));
  };

  /* Logout handler */
  const handleLogout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');
  };

  return (
    <Router>
      <Routes>

        {/* 🔓 Public Route */}
        <Route
          path="/login"
          element={
            token
              ? <Navigate to="/" replace />
              : <Login onLoginSuccess={handleLoginSuccess} />
          }
        />

        {/* 🔐 Protected Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute token={token}>
              <Home user={user} onLogout={handleLogout} />
            </ProtectedRoute>
          }
        >
          <Route index element={<HomePage />} />

          <Route path="people-campus" element={<PeopleCampus user={user} />} />
          <Route path="people-campus/academic-section" element={<AcademicSection />} />
          <Route path="people-campus/administrative-section" element={<AdministrativeSection />} />
          <Route path="people-campus/igrc" element={<IgrcSection />} />
          <Route path="people-campus/icc" element={<IccSection />} />
          <Route path="people-campus/ewd" element={<EwdSection />} />
          <Route path="people-campus/iar" element={<IarSection />} />

          <Route path="research" element={<Research />} />
          <Route path="research/icsr" element={<ResearchIcsrSection />} />
          <Route path="research/administrative-section" element={<ResearchAdministrativeSection />} />
          <Route path="research/library" element={<ResearchLibrarySection />} />

          <Route path="education" element={<Education user={user}/>} />
          <Route path="education/placements" element={<PlacementSection />} />
          <Route path="education/administrative-section" element={<AdministrativeSection />} />
          <Route path="education/academic-section" element={<EducationAcademicSection />} />

          <Route path="industry-connect" element={<IndustryConnect />} />
          <Route path="industry-connect/icsr" element={<IcsrSection />} />
          <Route path="industry-connect/conclave" element={<ConclaveSection />} />

          <Route path="innovation-entrepreneurship" element={<InnovationSection />} />

          <Route path="outreach-extension" element={<OutreachExtension />} />
          <Route path="outreach-extension/open-house" element={<OpenHouseSection />} />
          <Route path="outreach-extension/nptel" element={<NptelSection />} />
          <Route path="outreach-extension/uba" element={<UbaSection />} />

          <Route path="profile" element={<Profile user={user} />} />
          <Route path="upload" element={<UploadForm token={token} onLogout={handleLogout} />} />

          {/* ✅ Create User (Super Admin only – frontend guarded inside component) */}
          <Route
            path="create-user"
            element={<CreateUser user={user} token={token} />}
          />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </Router>
  );
}

export default App;
