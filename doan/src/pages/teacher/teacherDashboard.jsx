// import React from 'react';
// import { Link } from 'react-router-dom';
// import { useAuth } from '../../contexts/AuthContext';
// import Card from '../../components/common/Card';

// const teacherDashboard = () => {
//   const { user } = useAuth();

//   const teacherStats = [
//     { title: 'Số lớp đang dạy', value: '5', icon: '🏫' },
//     { title: 'Học sinh', value: '150', icon: '👨‍🎓' },
//     { title: 'Contest đã tạo', value: '8', icon: '🏆' },
//     { title: 'Bài tập chưa chấm', value: '23', icon: '📝' }
//   ];

//   return (
//     <div className="teacher-dashboard">
//       <div className="dashboard-header">
//         <h1>Giáo viên Dashboard</h1>
//         <p>Quản lý lớp học và theo dõi học sinh</p>
//       </div>

//       <div className="stats-grid">
//         {teacherStats.map((stat, index) => (
//           <Card key={index} className="stat-card">
//             <div className="stat-icon">{stat.icon}</div>
//             <h3>{stat.value}</h3>
//             <p>{stat.title}</p>
//           </Card>
//         ))}
//       </div>

//       <div className="quick-actions">
//         <h2>Thao tác nhanh</h2>
//         <div className="action-grid">
//           <Link to="/teacher/classes" className="action-card">
//             <div className="action-icon">🏫</div>
//             <h3>Quản lý lớp học</h3>
//             <p>Xem và quản lý các lớp của bạn</p>
//           </Link>
          
//           <Link to="/teacher/create-contest" className="action-card">
//             <div className="action-icon">🏆</div>
//             <h3>Tạo Contest</h3>
//             <p>Tạo cuộc thi mới cho học sinh</p>
//           </Link>
          
//           <Link to="/teacher/student-results" className="action-card">
//             <div className="action-icon">📊</div>
//             <h3>Kết quả học sinh</h3>
//             <p>Theo dõi tiến độ học tập</p>
//           </Link>
          
//           <Link to="/teacher/forum" className="action-card">
//             <div className="action-icon">💬</div>
//             <h3>Diễn đàn</h3>
//             <p>Thảo luận với học sinh và đồng nghiệp</p>
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default teacherDashboard;