import React from 'react';
import Card from '../common/Card';

const StatsGrid = ({ stats = {}, dailyGoal = {} }) => {
  const {
    highestScore = 32450,
    speed = "2.1s", 
    winStreak = 15,
    rank = 125
  } = stats;

  const {
    current = 35,
    target = 60
  } = dailyGoal;

  const progressGoal = Math.round((current / target) * 100);

  return (
    <section className="stats-section">
      <h2>Thống Kê & Mục Tiêu</h2>
      
      <div className="stats-grid">
        <Card className="stat-card">
          <div className="stat-value">{highestScore.toLocaleString()}</div>
          <div className="stat-label">Điểm Cao Nhất</div>
        </Card>
        
        <Card className="stat-card">
          <div className="stat-value">{speed}</div>
          <div className="stat-label">Tốc Độ 1B</div>
        </Card>
        
        <Card className="stat-card">
          <div className="stat-value">{winStreak}</div>
          <div className="stat-label">Chuỗi Thắng</div>
        </Card>
        
        <Card className="stat-card">
          <div className="stat-value">#{rank}</div>
          <div className="stat-label">Hạng</div>
        </Card>
      </div>

      <Card className="daily-goal">
        <div className="goal-header">
          <h3>Mục Tiêu Hàng Ngày</h3>
          <div className="goal-reward">50 xu vàng</div>
        </div>
        <div className="goal-progress">
          <div className="goal-text">
            Hoàn thành {current}/{target} câu hỏi để nhận 50 xu vàng
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progressGoal}%` }}
            ></div>
          </div>
          <div className="progress-text">{progressGoal}%</div>
        </div>
      </Card>
    </section>
  );
};

export default StatsGrid;