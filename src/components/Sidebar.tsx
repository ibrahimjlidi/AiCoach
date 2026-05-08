import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Lightbulb,
  Map,
  MessageCircle,
  User,
  BookOpen,
  Zap,
  GraduationCap,
} from 'lucide-react';

export default function Sidebar() {
  const location = useLocation();

  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/cv-analysis', icon: FileText, label: 'CV Analysis' },
    { path: '/recommendations', icon: Lightbulb, label: 'Recommendations' },
    { path: '/roadmap', icon: Map, label: 'Roadmap' },
    { path: '/chatbot', icon: MessageCircle, label: 'Chatbot' },
    { path: '/my-learning', icon: BookOpen, label: 'My Learning' },
    { path: '/browse-courses', icon: GraduationCap, label: 'Browse Courses' },
    { path: '/skill-assessment', icon: Zap, label: 'Skill Assessment' },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200 pt-6">
      <div className="px-6 mb-8">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">AI</span>
          </div>
          <span className="font-bold text-lg text-gray-900">AiCoach</span>
        </div>
      </div>

      <nav className="space-y-1 px-3">
        {navItems.map(({ path, icon: Icon, label }) => {
          const isActive = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-indigo-50 text-indigo-500'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Icon size={20} />
              <span className="text-sm font-medium">{label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
