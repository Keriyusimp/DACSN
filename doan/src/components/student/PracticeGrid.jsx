import React from 'react';
import Card from '../common/Card';

const PracticeGrid = ({ practiceTopics = [], onPracticeStart }) => {
  // Dữ liệu từ hình ảnh
  const practiceData = [
    {
      id: 1,
      name: "Cộng trừ Cơ Bản",
      icon: "➕➖",
      energy: 1500,
      difficulty: "Dễ"
    },
    {
      id: 2,
      name: "Nhân Chia Nâng Cao", 
      icon: "✖️➗",
      energy: 875,
      difficulty: "Trung bình"
    },
    {
      id: 3,
      name: "Phép Toán Hổn Hợp",
      icon: "✨",
      energy: 2100,
      difficulty: "Khó"
    },
    {
      id: 4,
      name: "Tính Toán Nhanh",
      icon: "⚡",
      energy: 3210,
      difficulty: "Khó"
    }
  ];

  return (
    <section className="practice-section">
      <h2>LUYỆN TẬP ĐƠN</h2>
      <div className="practice-grid">
        {practiceData.map(topic => (
          <Card key={topic.id} className="practice-card" onClick={() => onPracticeStart(topic.id)}>
            <div className="topic-header">
              <div className="topic-icon">{topic.icon}</div>
              <div className="topic-energy">Năng lượng: {topic.energy}</div>
            </div>
            <div className="topic-name">{topic.name}</div>
            <div className="topic-difficulty">{topic.difficulty}</div>
            <button className="start-button">
              BẮT ĐẦU
            </button>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default PracticeGrid;