// src/pages/LoginPage.jsx

import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';
import { authenticateUser } from '../services/api.js';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Gọi API để xác thực
      const userData = await authenticateUser(email, password);
      // Nếu thành công, gọi login từ Context để lưu state
      login(userData);
      // Chuyển hướng đến trang chủ
      navigate('/');
    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h2>Chào mừng đến với Math Arena</h2>
        <p>Đăng nhập để tiếp tục hành trình của bạn</p>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Nhập email"
              required
              disabled={loading}
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Mật khẩu</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Nhập mật khẩu"
              required
              disabled={loading}
            />
          </div>
          {error && <p className="error-message" style={{color: '#ff8a8a'}}>{error}</p>}
          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? 'Đang xử lý...' : 'Đăng Nhập'}
          </button>
        </form>
        <div className="login--info">
          <p>Email: <strong>admin@email.com</strong> | Mật khẩu: <strong>123</strong></p>
          <p>Email: <strong>teacher@email.com</strong> | Mật khẩu: <strong>123</strong></p>
          <p>Email: <strong>student@email.com</strong> | Mật khẩu: <strong>123</strong></p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;