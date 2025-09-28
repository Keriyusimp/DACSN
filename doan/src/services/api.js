// src/services/api.js

// --- DATABASE GIẢ LẬP MỚI (Hỗ trợ nhiều người dùng và mật khẩu) ---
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
    password: "123", // Mật khẩu cho admin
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


// --- CÁC DỮ LIỆU TĨNH CŨ (Giữ lại theo yêu cầu) ---
// Lưu ý: Các dữ liệu này có thể không đồng bộ với MOCK_USER_DATABASE ở trên.

// Dữ liệu người dùng
export const USER_DATA = {
  id: 1,
  name: "Keriyu",
  avatar: "👦",
  level: 15,
  experience: 750,
  coins: 1200
};

// Thống kê
export const STATS_DATA = {
  totalPractice: 45,
  correctAnswers: 38,
  streak: 12,
  rank: 15
};

// Mục tiêu hàng ngày
export const DAILY_GOAL = {
  current: 3,
  target: 5,
  progress: 60
};

// Chủ đề luyện tập
export const PRACTICE_TOPICS = [
  { 
    id: 1, 
    name: "Phép cộng", 
    icon: "+", 
    personalBest: "10s",
    difficulty: "Dễ"
  },
  { 
    id: 2, 
    name: "Phép trừ", 
    icon: "-", 
    personalBest: "12s",
    difficulty: "Dễ"
  },
  { 
    id: 3, 
    name: "Phép nhân", 
    icon: "×", 
    personalBest: "15s",
    difficulty: "Trung bình"
  },
  { 
    id: 4, 
    name: "Phép chia", 
    icon: "÷", 
    personalBest: "18s",
    difficulty: "Trung bình"
  },
  { 
    id: 5, 
    name: "Hỗn hợp", 
    icon: "±", 
    personalBest: "25s",
    difficulty: "Khó"
  }
];

// Boss thách đấu
export const CHALLENGE_BOSSES = [
  {
    id: 1,
    name: "Toán Sư Rồng Lửa",
    level: 3,
    unlocked: true,
    avatar: "🐲"
  },
  {
    id: 2,
    name: "Phù Thủy Số Học",
    level: 5,
    unlocked: true,
    avatar: "🧙"
  },
  {
    id: 3,
    name: "Robot Siêu Tính",
    level: 8,
    unlocked: false,
    avatar: "🤖"
  }
];

// Bảng xếp hạng
export const LEADERBOARD_DATA = [
  { rank: 1, name: "Lý Sang Hiếc", score: 980, avatar: "👦" },
  { rank: 2, name: "Huỳnh Quang Hồ", score: 950, avatar: "👦" },
  { rank: 3, name: "Lý Minh Hùng", score: 920, avatar: "👦" },
  { rank: 4, name: "Thoi Mộc Lan", score: 890, avatar: "👩" },
  { rank: 5, name: "Liễu Mẫn", score: 860, avatar: "👧" }
];