// src/components/common/ThemeToggle.jsx

import { useTheme } from '../../contexts/ThemeContext';
import '../../styles/themes/themetoggle.css';
import '../../styles/base/variables.css';

const ThemeToggle = () => {
  // Lấy state và hàm cập nhật từ Context
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <div className="theme-toggle-wrapper">
      <div className="toggleWrapper">
        <input
          className="input"
          id="dn"
          type="checkbox"
          checked={isDarkMode} // Gắn trạng thái của React vào checkbox
          onChange={toggleTheme} // Gọi hàm toggleTheme khi có thay đổi
        />
        <label className="toggle" htmlFor="dn">
          <span className="toggle__handler">
            <span className="crater crater--1" />
            <span className="crater crater--2" />
            <span className="crater crater--3" />
          </span>
          <span className="star star--1" />
          <span className="star star--2" />
          <span className="star star--3" />
          <span className="star star--4" />
          <span className="star star--5" />
          <span className="star star--6" />
        </label>
      </div>
    </div>
  );
};

export default ThemeToggle;