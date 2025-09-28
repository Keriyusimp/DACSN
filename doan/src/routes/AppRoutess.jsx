import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import LoginPage from '../pages/loginPage.jsx';
import NotFoundPage from '../pages/notFoundPage.jsx';
import StudentDashboardT from '../pages/student/StudentDashboardT.jsx';
const AdminDashboard = React.lazy(() => import('../pages/Admin/AdminDashboard.jsx'));
const Header = React.lazy(() => import('../components/layout/Header.jsx'));
const Footer = React.lazy(() => import('../components/layout/Footer.jsx'));
const PlaceholderPage = ({ title, description }) => (
  <div className="page-container">
    <h1>{title}</h1>
    <p>{description || "Trang này đang được phát triển..."}</p>
    <div className="placeholder-content">
      <p>Chức năng sẽ được cập nhật trong phiên bản tiếp theo.</p>
    </div>
  </div>
);

const AppRoutes = () => {
  const { user } = useAuth();
  const Layout = ({ children }) => (
    <div className="layout">
      <Header />
      <main className="main-content">
        {children}
      </main>
      <Footer />
    </div>
  );
  // Dashboard components
  const AdminDashboard = () => (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Admin</h1>
        <p>Quản lý toàn bộ hệ thống Math Arena</p>
      </div>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <h3>1,250</h3>
          <p>Tổng người dùng</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon">❓</div>
          <h3>5,678</h3>
          <p>Tổng câu hỏi</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🏆</div>
          <h3>12</h3>
          <p>Contest đang diễn ra</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🔒</div>
          <h3>12</h3>
          <p>Bảo mật</p>
        </div>
      </div>
      <div className="quick-actions">
        <h2>Thao tác nhanh</h2>
        <div className="action-grid">
          <a href="/admin/users" className="action-card">
            <div className="action-icon">👥</div>
            <h3>Quản lý người dùng</h3>
            <p>Thêm, xóa, sửa thông tin người dùng</p>
          </a>
          <a href="/admin/questions" className="action-card">
            <div className="action-icon">❓</div>
            <h3>Ngân hàng câu hỏi</h3>
            <p>Quản lý câu hỏi và chủ đề</p>
          </a>
          <a href="/admin/contests" className="action-card">
            <div className="action-icon">🏆</div>
            <h3>Quản lý Contest</h3>
            <p>Tạo và quản lý các cuộc thi</p>
          </a>
        </div>
      </div>
    </div>
  );
  const TeacherDashboard = () => (
    <div className="teacher-dashboard">
      <div className="dashboard-header">
        <h1>Giáo viên</h1>
        <p>Quản lý lớp học và theo dõi học sinh</p>
      </div>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">🏫</div>
          <h3>5</h3>
          <p>Số lớp đang dạy</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon">👨‍🎓</div>
          <h3>150</h3>
          <p>Học sinh</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🏆</div>
          <h3>8</h3>
          <p>Contest đã tạo</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📝</div>
          <h3>23</h3>
          <p>Bài tập chưa chấm</p>
        </div>
      </div>
      <div className="quick-actions">
        <h2>Thao tác nhanh</h2>
        <div className="action-grid">
          <a href="/teacher/classes" className="action-card">
            <div className="action-icon">🏫</div>
            <h3>Quản lý lớp học</h3>
            <p>Xem và quản lý các lớp của bạn</p>
          </a>
          <a href="/teacher/create-contest" className="action-card">
            <div className="action-icon">🏆</div>
            <h3>Tạo Contest</h3>
            <p>Tạo cuộc thi mới cho học sinh</p>
          </a>
          <a href="/teacher/student-results" className="action-card">
            <div className="action-icon">📊</div>
            <h3>Kết quả học sinh</h3>
            <p>Theo dõi tiến độ học tập</p>
          </a>
        </div>
      </div>
    </div>
  );
  const StudentDashboard = () => (
    <div className="student-dashboard">
{/*       <div className="dashboard-header">
        <h1>Chào mừng trở lại, {user?.name}!</h1>
        <p>Tiếp tục hành trình chinh phục toán học của bạn</p>
      </div> */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">⭐</div>
          <h3>32,450</h3>
          <p>Điểm cao nhất</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⚡</div>
          <h3>2.1s</h3>
          <p>Tốc độ trung bình</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🔥</div>
          <h3>15</h3>
          <p>Chuỗi thắng</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🏅</div>
          <h3>#125</h3>
          <p>Hạng</p>
        </div>
      </div>
      <div className="dashboard-actions">
{/*         <div className="action-card">
          <h3>🔄 Luyện tập</h3>
          <p>Rèn luyện kỹ năng với các bài tập cá nhân</p>
          <a href="/student/practice" className="action-btn">Bắt đầu luyện tập</a>
        </div> */}
        <div className="action-card">
{/* 
          <h3>⚔️ Thách đấu</h3>
          <p>Thi đấu với bạn bè và người chơi khác</p>
          <a href="/student/challenge" className="action-btn">Vào thách đấu</a> */}
        </div>
      </div>
    </div>
  );
  return (
    <React.Suspense fallback={<div className="loading">Loading...</div>}>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={
          user ? <Navigate to={`/${user.role}/dashboard`} replace /> : <LoginPage />
        } />
        {/* Admin Routes */}
        <Route path="/admin/*" element={
          <ProtectedRoute requiredRole="admin">
            <Layout>
              <Routes>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="users" element={<PlaceholderPage title="Quản lý người dùng" />} />
                <Route path="questions" element={<PlaceholderPage title="Ngân hàng câu hỏi" />} />
                <Route path="contests" element={<PlaceholderPage title="Quản lý Contest" />} />
                <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
              </Routes>
            </Layout>
          </ProtectedRoute>
        } />
        {/* Teacher Routes */}
        <Route path="/teacher/*" element={
          <ProtectedRoute requiredRole="teacher">
            <Layout>
              <Routes>
                <Route path="dashboard" element={<TeacherDashboard />} />
                <Route path="classes" element={<PlaceholderPage title="Quản lý lớp học" />} />
                <Route path="create-contest" element={<PlaceholderPage title="Tạo Contest" />} />
                <Route path="student-results" element={<PlaceholderPage title="Kết quả học sinh" />} />
                <Route path="*" element={<Navigate to="/teacher/dashboard" replace />} />
              </Routes>
            </Layout>
          </ProtectedRoute>
        } />
        {/* Student Routes */}
        <Route path="/student/*" element={
          <ProtectedRoute requiredRole="student">
            <Layout>
              <Routes>
                <Route path="dashboard" element={<StudentDashboardT />} />
                <Route path="*" element={<Navigate to="/student/dashboard" replace />} />
              </Routes>
            </Layout>
          </ProtectedRoute>
        } />
        {/* Default Route */}
        <Route path="/" element={
          user ?
            <Navigate to={`/${user.role}/dashboard`} replace /> :
            <Navigate to="/login" replace />
        } />
        {/* 404 Route */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </React.Suspense>
  );
};

export default AppRoutes;
const MOCK_USER_DATABASE = {
  "1": {
    id: 1,
    email: "student@email.com",
    password: "123", // Mật khẩu cho student
    role: "student",
    name: "Keriyu",
    avatar: "👦",
    level: 15,
  },
  "2": {
    id: 2,
    email: "teacher@email.com",
    password: "123", // Mật khẩu cho teacher
    role: "teacher",
    name: "Trần Thị B",
    avatar: "👩‍🏫",
    level: 20,
  },
  "3": {
    id: 3,
    email: "admin@email.com",
    password: "123", 
    role: "admin",
    name: "Hoàng Quản Trị",
    avatar: "👑",
    level: 99,
  }
};

// --- HÀM XÁC THỰC NGƯỜI DÙNG MỚI (Sẽ dùng cho trang LoginPage) ---
export const authenticateUser = async (email, password) => {
  console.log(`API: Authenticating user with email: ${email}`);
  const user = Object.values(MOCK_USER_DATABASE).find(
    u => u.email.toLowerCase() === email.toLowerCase()
  );
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!user) {
        return reject(new Error("Email không tồn tại."));
      }
      if (user.password !== password) {
        return reject(new Error("Sai mật khẩu. Vui lòng thử lại."));
      }
      const { password: _, ...userToReturn } = user;
      resolve(userToReturn);
    }, 700);
  });
};
// Bảng xếp hạng
export const LEADERBOARD_DATA = [
  { rank: 1, name: "Lý Sang Hiếc", score: 980, avatar: "👦" },
  { rank: 2, name: "Huỳnh Quang Hồ", score: 950, avatar: "👦" },
  { rank: 3, name: "Lý Minh Hùng", score: 920, avatar: "👦" },
  { rank: 4, name: "Thoi Mộc Lan", score: 890, avatar: "👩" },
  { rank: 5, name: "Liễu Mẫn", score: 860, avatar: "👧" }
];