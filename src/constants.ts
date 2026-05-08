// Color constants
export const COLORS = {
  primary: '#4F46E5',
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',
  gray: '#6B7280',
};

// Status types
export const STATUS_TYPES = {
  COMPLETED: 'completed',
  IN_PROGRESS: 'in-progress',
  UPCOMING: 'upcoming',
  NOT_STARTED: 'not-started',
};

// Difficulty levels
export const DIFFICULTY_LEVELS = {
  BEGINNER: 'Beginner',
  INTERMEDIATE: 'Intermediate',
  ADVANCED: 'Advanced',
};

// Skills categories
export const SKILL_CATEGORIES = {
  FRONTEND: 'Frontend',
  BACKEND: 'Backend',
  DEVOPS: 'DevOps',
  DATA_SCIENCE: 'Data Science',
  CLOUD: 'Cloud',
  SOFT_SKILLS: 'Soft Skills',
};

// Learning platforms
export const LEARNING_PLATFORMS = [
  'Udemy',
  'Coursera',
  'Pluralsight',
  'Egghead',
  'DataCamp',
  'Linux Academy',
  'AWS',
];

// Mock user data
export const MOCK_USER = {
  id: '1',
  name: 'John Doe',
  email: 'john@example.com',
  title: 'Senior Full Stack Developer',
  avatar: 'JD',
  memberSince: 'Premium Member',
};

// Navigation items
export const NAVIGATION_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { path: '/cv-analysis', label: 'CV Analysis', icon: 'FileText' },
  { path: '/recommendations', label: 'Recommendations', icon: 'Lightbulb' },
  { path: '/roadmap', label: 'Roadmap', icon: 'Map' },
  { path: '/chatbot', label: 'Chatbot', icon: 'MessageCircle' },
  { path: '/my-learning', label: 'My Learning', icon: 'BookOpen' },
  { path: '/browse-courses', label: 'Browse Courses', icon: 'GraduationCap' },
  { path: '/skill-assessment', label: 'Skill Assessment', icon: 'Zap' },
  { path: '/profile', label: 'Profile', icon: 'User' },
];

// API endpoints (for future use)
export const API_ENDPOINTS = {
  AUTH_LOGIN: '/api/auth/login',
  AUTH_SIGNUP: '/api/auth/signup',
  USER_PROFILE: '/api/user/profile',
  COURSES: '/api/courses',
  RECOMMENDATIONS: '/api/recommendations',
  SKILLS: '/api/skills',
  ASSESSMENTS: '/api/assessments',
};

// Validation rules
export const VALIDATION_RULES = {
  MIN_PASSWORD_LENGTH: 8,
  MAX_PASSWORD_LENGTH: 128,
  MIN_NAME_LENGTH: 2,
  MAX_NAME_LENGTH: 100,
};

// Toast messages
export const TOAST_MESSAGES = {
  SUCCESS_LOGIN: 'Successfully logged in!',
  SUCCESS_LOGOUT: 'Successfully logged out!',
  ERROR_LOGIN: 'Invalid credentials',
  ERROR_NETWORK: 'Network error occurred',
  SUCCESS_PROFILE_UPDATE: 'Profile updated successfully!',
  SUCCESS_COURSE_ENROLLMENT: 'Enrolled in course successfully!',
};
