import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiEdit, FiBook, FiBarChart2, FiCheckSquare, FiFileText } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? 'active' : '';

  const teacherMenuItems = [
    { path: '/absensi', label: 'Absensi', icon: <FiCheckSquare /> },
    { path: '/jurnal', label: 'Jurnal', icon: <FiFileText /> },
    { path: '/nilai', label: 'Tabel Nilai', icon: <FiBarChart2 /> },
    { path: '/kehadiran', label: 'Tabel Kehadiran', icon: <FiEdit /> }
  ];

  const studentMenuItems = [
    { path: '/absensi', label: 'Absensi', icon: <FiCheckSquare /> },
    { path: '/kehadiran', label: 'Tabel Kehadiran', icon: <FiEdit /> }
  ];

  const menuItems = user?.role === 'guru' ? teacherMenuItems : studentMenuItems;

  return (
    <aside className="sidebar">
      <ul className="sidebar-menu">
        {menuItems.map((item) => (
          <li key={item.path}>
            <Link to={item.path} className={isActive(item.path)}>
              {item.icon}
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
