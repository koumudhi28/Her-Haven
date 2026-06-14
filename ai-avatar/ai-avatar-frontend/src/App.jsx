import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import TherapyBot from './pages/TherapyBot';
import LawBot from './pages/LawBot';
import HealthReportPage from './pages/HealthReportPage';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import SteganographyBot from './pages/SteganographyBot';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route
            path="/therapy-bot"
            element={
              <ProtectedRoute>
                <TherapyBot />
              </ProtectedRoute>
            }
          />
          <Route
            path="/law-bot"
            element={
              <ProtectedRoute>
                <LawBot />
              </ProtectedRoute>
            }
          />
          <Route
            path="/health-tracker"
            element={
              <ProtectedRoute>
                <HealthReportPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/steganography-bot"
            element={
              <ProtectedRoute>
                <SteganographyBot />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
