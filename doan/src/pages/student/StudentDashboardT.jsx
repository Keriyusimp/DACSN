import React from 'react';
import '../../styles/MathArena.css';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import PracticeGrid from '../../components/student/PracticeGrid';
import ChallengeArena from '../../components/student/ChallengeArena';
import StatsGrid from '../../components/student/StatsGrid';
import '../../styles/pages/StudentDB.css';
import { USER_DATA } from '../../services/api';

const StudentDashboardT = () => {
  console.log('🎯 StudentDashboardT ĐANG CHẠY!');

  const handlePracticeStart = (topicId) => {
    console.log('📚 Practice started:', topicId);
    alert(`Bắt đầu luyện tập: Topic ${topicId}`);
  };

  const handleBossChallenge = (bossId) => {
    console.log('🐲 Boss challenge:', bossId);
    alert(`Thách đấu với boss: ${bossId}`);
  };

  const handleFindOpponent = () => {
    console.log('⚔️ Finding opponent');
    alert("Đã tìm thấy đối thủ! Sẵn sàng chiến đấu!");
  };

  // Dữ liệu thống kê
  const statsData = {
    highestScore: 32450,
    speed: "2.1s",
    winStreak: 15,
    rank: 125
  };

  const dailyGoalData = {
    current: 35,
    target: 60
  };

  return (
    <div className="math-arena">
      <div className="stars-overlay"></div>
      
      <main className="arena-main">
        <div className="dashboard-layout">
  <div className="dashboard-section">
    <StatsGrid stats={statsData} dailyGoal={dailyGoalData} />
  </div>

  <div className="dashboard-section">
    <PracticeGrid 
      practiceTopics={[]} 
      onPracticeStart={handlePracticeStart} 
    />
  </div>

  <div className="dashboard-section">
    <ChallengeArena 
      onBossChallenge={handleBossChallenge} 
      onFindOpponent={handleFindOpponent} 
    />
  </div>
</div>

      </main>
    </div>
  );
};

export default StudentDashboardT;