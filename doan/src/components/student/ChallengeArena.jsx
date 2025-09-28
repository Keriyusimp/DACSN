import React, { useState } from 'react';
import Card from '../common/Card';
import AnimatedButton from '../common/AnimatedButton.jsx';

const ChallengeArena = ({ onBossChallenge, onFindOpponent }) => {
  const [isFindingOpponent, setIsFindingOpponent] = useState(false);

  const handleFindOpponent = () => {
    setIsFindingOpponent(true);
    setTimeout(() => {
      setIsFindingOpponent(false);
      onFindOpponent();
    }, 3000);
  };

  // Boss data từ hình ảnh
  const challengeBosses = [
    {
      id: 1,
      name: "Giant Calculator",
      level: 20,
      unlocked: true
    },
    {
      id: 2, 
      name: "Master Equation",
      level: 50,
      unlocked: false
    }
  ];

  const handleCreateRoom = () => {
    alert("Tạo phòng thành công!");
  };

  const handleJoinRoom = () => {
    alert("Vào phòng thành công!");
  };

  return (
    <section className="challenge-section">
      <h2>THÁCH ĐẤU</h2>
      
      <div className="challenge-modes">
        <Card className="pvp-mode">
          <h3>Thách Đấu Trực Tuyến</h3>
          
          {/* Thay thế nút cũ bằng AnimatedButton */}
          <AnimatedButton 
            onClick={handleFindOpponent}
            disabled={isFindingOpponent}
            className={isFindingOpponent ? 'searching' : ''}
          >
            {isFindingOpponent ? 'Đang tìm đối thủ...' : 'TÌM ĐỐI THỦ'}
          </AnimatedButton>
          
          <div className="friend-challenge">
            <button className="friend-btn" onClick={handleCreateRoom}>Tạo Phòng</button>
            <button className="friend-btn" onClick={handleJoinRoom}>Vào Phòng</button>
          </div>
        </Card>

        <Card className="pve-mode">
          <h3>Vượt Ải (PvE)</h3>
          <div className="boss-list">
            {challengeBosses.map(boss => (
              <div 
                key={boss.id} 
                className={`boss-card ${boss.unlocked ? '' : 'locked'}`}
                onClick={() => boss.unlocked && onBossChallenge(boss.id)}
              >
                <div className="boss-avatar">
                  {boss.unlocked ? "👹" : "🔒"}
                </div>
                <div className="boss-info">
                  <div className="boss-name">{boss.name}</div>
                  <div className="boss-level">Lv. {boss.level}</div>
                  {!boss.unlocked && <div className="boss-status">Main boss!</div>}
                </div>
                
                {boss.unlocked ? (
                  <button className="challenge-btn">Chinh phục</button>
                ) : (
                  <div className="lock-icon">🔒</div>
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default ChallengeArena;