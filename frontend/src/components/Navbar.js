import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiLogOut, FiUser, FiMenu } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getUserGreeting = () => {
    if (user?.role === 'guru') {
      const title = user.firstName.toLowerCase().includes('mr') ? 'Mr.' : 'Mrs.';
      return `${title} ${user.lastName}`;
    }
    return user?.firstName || 'User';
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">ABSENSI FADAM SCHOOL</div>
      <div className="navbar-user">
        <span>Selamat Datang, {getUserGreeting()}</span>
        <div className="navbar-menu">
          <button onClick={() => navigate('/profile')}>
            <FiUser />
            Profile
          </button>
          <button onClick={handleLogout}>
            <FiLogOut />
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
