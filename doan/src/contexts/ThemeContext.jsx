import { createContext, useState, useContext, useEffect } from 'react';

// Tạo Context
const ThemeContext = createContext();

// Tạo Provider - component cha để bọc ứng dụng
export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false); // Mặc định là chế độ sáng

  // Khởi tạo theme từ localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    } else {
      setIsDarkMode(false);
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    }
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(prevMode => {
      const newTheme = !prevMode;
      
      // Áp dụng theme class cho body
      if (newTheme) {
        document.body.classList.add('dark-theme');
        document.body.classList.remove('light-theme');
        localStorage.setItem('theme', 'dark');
      } else {
        document.body.classList.add('light-theme');
        document.body.classList.remove('dark-theme');
        localStorage.setItem('theme', 'light');
      }
      
      return newTheme;
    });
  };

  const value = {
    isDarkMode,
    toggleTheme,
    theme: isDarkMode ? 'dark-theme' : 'light-theme'
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

// Tạo custom Hook để sử dụng Context dễ dàng hơn
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};