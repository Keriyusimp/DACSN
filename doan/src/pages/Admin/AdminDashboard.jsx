// pages/Admin/AdminDashboard.js
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext.jsx';
import '../../../styles/pages/Admin.css';

const AdminDashboard = () => {
  const { user } = useAuth();

  const adminStats = [
    { title: 'Tổng người dùng', value: '1,250', icon: '👥' },
    { title: 'Tổng câu hỏi', value: '5,678', icon: '❓' },
    { title: 'Contest đang diễn ra', value: '12', icon: '🏆' },
  ];

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Quản lý toàn bộ hệ thống Math Arena</p>
      </div>

      {/* Thay thế Card component bằng div thông thường */}
      <div className="stats-grid">
        {adminStats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <h3>{stat.value}</h3>
            <p>{stat.title}</p>
          </div>
        ))}
      </div>

      <div className="quick-actions">
        <h2>Thao tác nhanh</h2>
        <div className="action-grid">
          <Link to="/admin/users" className="action-card">
            <div className="action-icon">👥</div>
            <h3>Quản lý người dùng</h3>
            <p>Thêm, xóa, sửa thông tin người dùng</p>
          </Link>
          
          <Link to="/admin/questions" className="action-card">
            <div className="action-icon">❓</div>
            <h3>Ngân hàng câu hỏi</h3>
            <p>Quản lý câu hỏi và chủ đề</p>
          </Link>
          
          <Link to="/admin/contests" className="action-card">
            <div className="action-icon">🏆</div>
            <h3>Quản lý Contest</h3>
            <p>Tạo và quản lý các cuộc thi</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;