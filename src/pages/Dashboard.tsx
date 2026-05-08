
import { TrendingUp, Award, BookOpen, AlertCircle } from 'lucide-react';
import {
  LineChart,
  Line,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import StatCard from '../components/StatCard';
import SkillTag from '../components/SkillTag';

const dashboardData = [
  { month: 'Jan', learning: 20, practice: 15 },
  { month: 'Feb', learning: 35, practice: 25 },
  { month: 'Mar', learning: 45, practice: 35 },
  { month: 'Apr', learning: 65, practice: 55 },
  { month: 'May', learning: 75, practice: 70 },
  { month: 'Jun', learning: 85, practice: 80 },
];

const radarData = [
  { skill: 'React', value: 85 },
  { skill: 'TypeScript', value: 75 },
  { skill: 'Node.js', value: 70 },
  { skill: 'Python', value: 65 },
  { skill: 'Communication', value: 80 },
  { skill: 'Leadership', value: 72 },
];

const skills = [
  { name: 'React', progress: 85 },
  { name: 'TypeScript', progress: 75 },
  { name: 'Node.js', progress: 70 },
  { name: 'Python', progress: 65 },
  { name: 'AWS', progress: 60 },
  { name: 'Docker', progress: 55 },
];

export default function Dashboard() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's your progress overview</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <StatCard
          label="Total Skills"
          value="12"
          change="+2 this month"
          isPositive={true}
          icon={<Award size={24} />}
        />
        <StatCard
          label="Career Match"
          value="78%"
          change="+5% improvement"
          isPositive={true}
          icon={<TrendingUp size={24} />}
        />
        <StatCard
          label="Completed Courses"
          value="8"
          change="2 in progress"
          isPositive={true}
          icon={<BookOpen size={24} />}
        />
        <StatCard
          label="Skill Gaps"
          value="4"
          change="Prioritized"
          isPositive={false}
          icon={<AlertCircle size={24} />}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Learning Progress</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dashboardData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="learning"
                stroke="#4F46E5"
                strokeWidth={2}
                dot={{ fill: '#4F46E5' }}
              />
              <Line
                type="monotone"
                dataKey="practice"
                stroke="#06b6d4"
                strokeWidth={2}
                dot={{ fill: '#06b6d4' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Skill Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="skill" stroke="#6b7280" />
              <PolarRadiusAxis stroke="#6b7280" />
              <Radar
                name="Proficiency"
                dataKey="value"
                stroke="#4F46E5"
                fill="#4F46E5"
                fillOpacity={0.6}
              />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Skills Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Your Skills</h2>
        <div className="grid grid-cols-3 gap-4">
          {skills.map((skill) => (
            <SkillTag key={skill.name} name={skill.name} progress={skill.progress} />
          ))}
        </div>
      </div>
    </div>
  );
}
