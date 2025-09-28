import React from 'react';
import Card from '../common/Card';

const Leaderboard = ({ leaderboard = [] }) => {
  return (
    <section className="leaderboard-section">
      <h2>Bảng Xếp Hạng</h2>
      <div className="leaderboard-tabs">
        <button className="tab active">Toàn Quốc</button>
        <button className="tab">Bạn Bè</button>
      </div>
      
      <Card className="leaderboard-list">
        {leaderboard.map(player => (
          <div key={player.rank} className={`leaderboard-item ${player.isCurrentUser ? 'current-user' : ''}`}>
            <div className="player-rank">#{player.rank}</div>
            <div className="player-name">{player.name}</div>
            <div className="player-score">{player.score.toLocaleString()}</div>
          </div>
        ))}
      </Card>
    </section>
  );
};

export default Leaderboard;