import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext.jsx';
import { useTheme } from '../../contexts/ThemeContext.jsx';
import ThemeToggle from '../common/ThemeToggle.jsx';
import '../../styles/components/header.css';

const Header = () => {
  const { user, logout } = useAuth();
  const { isDarkMode, toggleTheme, theme } = useTheme(); // Lấy theme từ context
  const navigate = useNavigate();
  const location = useLocation();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const isActiveRoute = (path) => {
    return location.pathname.startsWith(path);
  };

  // Component NavLink với hiệu ứng circle animation
  const NavLink = ({ to, children, className = '' }) => (
    <Link to={to} className={`nav-link ${className}`}>
      <span className="circle circle1" />
      <span className="circle circle2" />
      <span className="circle circle3" />
      <span className="circle circle4" />
      <span className="circle circle5" />
      <span className="nav-text">{children}</span>
    </Link>
  );

  // Component ProfileLink với hiệu ứng modern button
  const ProfileLink = ({ to, children, onClick }) => (
    <Link to={to} className="profile-link animated-button" onClick={onClick}>
      <svg viewBox="0 0 24 24" className="arr-2" xmlns="http://www.w3.org/2000/svg">
        <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
      </svg>
      <span className="text">{children}</span>
      <span className="circle" />
      <svg viewBox="0 0 24 24" className="arr-1" xmlns="http://www.w3.org/2000/svg">
        <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
      </svg>
    </Link>
  );

  // Component LogoutButton với comic style
  const LogoutButton = ({ onClick, children }) => (
    <button onClick={onClick} className="comic-button logout-btn">
      {children}
    </button>
  );

  const renderAdminNavigation = () => (
    <nav className="main-nav">
      <NavLink 
        to="/admin/dashboard" 
        className={isActiveRoute('/admin/dashboard') ? 'active' : ''}
      >
        Dashboard
      </NavLink>
      <NavLink 
        to="/admin/users" 
        className={isActiveRoute('/admin/users') ? 'active' : ''}
      >
        Quản lý người dùng
      </NavLink>
      <NavLink 
        to="/admin/questions" 
        className={isActiveRoute('/admin/questions') ? 'active' : ''}
      >
        Ngân hàng câu hỏi
      </NavLink>
      <NavLink 
        to="/admin/contests" 
        className={isActiveRoute('/admin/contests') ? 'active' : ''}
      >
        Quản lý Contest
      </NavLink>
    </nav>
  );

  const renderTeacherNavigation = () => (
    <nav className="main-nav">
      <NavLink 
        to="/teacher/dashboard" 
        className={isActiveRoute('/teacher/dashboard') ? 'active' : ''}
      >
        Dashboard
      </NavLink>
      <NavLink 
        to="/teacher/classes" 
        className={isActiveRoute('/teacher/classes') ? 'active' : ''}
      >
        Quản lý lớp
      </NavLink>
      <NavLink 
        to="/teacher/create-contest" 
        className={isActiveRoute('/teacher/create-contest') ? 'active' : ''}
      >
        Tạo Contest
      </NavLink>
      <NavLink 
        to="/student/leaderboard" 
        className={isActiveRoute('/student/leaderboard') ? 'active' : ''}
      >
        Xếp hạng
      </NavLink>
    </nav>
  );

  const renderStudentNavigation = () => (
    <nav className="main-nav">
      <NavLink 
        to="/student/dashboard" 
        className={isActiveRoute('/student/dashboard') ? 'active' : ''}
      >
        Trang chủ
      </NavLink>
      <NavLink 
        to="/student/practice" 
        className={isActiveRoute('/student/practice') ? 'active' : ''}
      >
        Luyện tập
      </NavLink>
      <NavLink 
        to="/student/challenge" 
        className={isActiveRoute('/student/challenge') ? 'active' : ''}
      >
        Thách đấu
      </NavLink>
      <NavLink 
        to="/student/leaderboard" 
        className={isActiveRoute('/student/leaderboard') ? 'active' : ''}
      >
        Xếp hạng
      </NavLink>
      <NavLink 
        to="/student/stats" 
        className={isActiveRoute('/student/stats') ? 'active' : ''}
      >
        Lịch sử đấu
      </NavLink>
    </nav>
  );

  const renderNavigation = () => {
    if (!user) return null;

    switch (user.role) {
      case 'admin':
        return renderAdminNavigation();
      case 'teacher':
        return renderTeacherNavigation();
      case 'student':
        return renderStudentNavigation();
      default:
        return null;
    }
  };

  return (
    <header className={`header ${theme}`}> {/* Sử dụng theme class */}
      <div className="header-container">
        <div className="logo">
          <Link to={user ? `/${user.role}/dashboard` : '/'} className="logo-link">
            <h1>🦉Math Arena</h1>
          </Link>
        </div>
        
        {user && (
          <>
            {renderNavigation()}
            
            <div className="header-actions">
              <ThemeToggle/>
              
              <div className="user-menu">
                <div className="profile-dropdown" ref={dropdownRef}>
                  <button 
                    className="profile-trigger" 
                    onClick={() => setIsDropdownOpen(prev => !prev)}
                  >
                    <span className="user-avatar">👨‍🎓</span>
                    <span className="welcome-text">{user.name}</span>
                    <span className="dropdown-arrow">▼</span>
                  </button>

                  {isDropdownOpen && (
                    <div className="dropdown-menu">
                      <ProfileLink 
                        to={`/${user.role}/profile`}
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        Hồ sơ
                      </ProfileLink>
                      <LogoutButton onClick={handleLogout}>
                        Đăng xuất
                      </LogoutButton>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;