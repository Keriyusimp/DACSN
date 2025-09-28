import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="not-found-page">
      <div className="not-found-container">
        <h1>404</h1>
        <h2>Oops! Trang không tồn tại.</h2>
        <p>
          Có vẻ như đường dẫn bạn đang tìm kiếm đã bị lạc đâu đó trong vũ trụ toán học.
        </p>
        <Link to="/" className="home-link-btn">
          Quay về Trang Chủ
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;