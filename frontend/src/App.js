import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Attendance from './pages/Attendance';
import AttendanceTable from './pages/AttendanceTable';
import Journal from './pages/Journal';
import Grades from './pages/Grades';
import Profile from './pages/Profile';
import './styles/index.css';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        fontSize: '1.2rem',
        color: '#6b7280'
      }}>
        Loading...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  return children;
};

const TeacherRoute = ({ children }) => {
  const { user } = useAuth();

  if (user?.role !== 'guru') {
    return <Navigate to="/absensi" />;
  }

  return children;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route
            path="/absensi"
            element={
              <ProtectedRoute>
                <Attendance />
              </ProtectedRoute>
            }
          />

          <Route
            path="/kehadiran"
            element={
              <ProtectedRoute>
                <AttendanceTable />
              </ProtectedRoute>
            }
          />

          <Route
            path="/jurnal"
            element={
              <ProtectedRoute>
                <TeacherRoute>
                  <Journal />
                </TeacherRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/nilai"
            element={
              <ProtectedRoute>
                <TeacherRoute>
                  <Grades />
                </TeacherRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route path="/" element={<Navigate to="/absensi" />} />
          <Route path="*" element={<Navigate to="/absensi" />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
