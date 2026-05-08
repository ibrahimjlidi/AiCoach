import { CheckCircle, Clock, BookOpen, Zap } from 'lucide-react';

interface LearningActivity {
  id: number;
  title: string;
  platform: string;
  progress: number;
  status: 'completed' | 'in-progress' | 'not-started';
  hoursSpent: number;
  totalHours: number;
  lastAccessed: string;
}

const learningActivities: LearningActivity[] = [
  {
    id: 1,
    title: 'Advanced React & TypeScript',
    platform: 'Udemy',
    progress: 100,
    status: 'completed',
    hoursSpent: 32,
    totalHours: 32,
    lastAccessed: 'Completed',
  },
  {
    id: 2,
    title: 'System Design Masterclass',
    platform: 'Coursera',
    progress: 65,
    status: 'in-progress',
    hoursSpent: 26,
    totalHours: 40,
    lastAccessed: 'Today',
  },
  {
    id: 3,
    title: 'Node.js Complete Guide',
    platform: 'Udemy',
    progress: 45,
    status: 'in-progress',
    hoursSpent: 11,
    totalHours: 25,
    lastAccessed: 'Yesterday',
  },
  {
    id: 4,
    title: 'AWS Solutions Architect',
    platform: 'AWS',
    progress: 0,
    status: 'not-started',
    hoursSpent: 0,
    totalHours: 35,
    lastAccessed: 'Not started',
  },
];

const stats = [
  { label: 'Total Learning Hours', value: '69', icon: Clock },
  { label: 'Courses Completed', value: '1', icon: CheckCircle },
  { label: 'In Progress', value: '2', icon: BookOpen },
  { label: 'Streak (Days)', value: '12', icon: Zap },
];

export default function MyLearning() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Learning</h1>
        <p className="text-gray-600 mt-1">Track your progress and manage your courses</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
                  <h3 className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</h3>
                </div>
                <Icon className="text-indigo-500" size={24} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Learning Activities */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">Your Courses</h2>
        </div>

        <div className="divide-y divide-gray-200">
          {learningActivities.map((activity) => (
            <div key={activity.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{activity.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{activity.platform}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    activity.status === 'completed'
                      ? 'bg-green-50 text-green-700'
                      : activity.status === 'in-progress'
                      ? 'bg-blue-50 text-blue-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {activity.status === 'completed'
                    ? 'Completed'
                    : activity.status === 'in-progress'
                    ? 'In Progress'
                    : 'Not Started'}
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Progress</span>
                    <span className="text-sm font-semibold text-gray-900">{activity.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        activity.status === 'completed'
                          ? 'bg-green-500'
                          : activity.status === 'in-progress'
                          ? 'bg-blue-500'
                          : 'bg-gray-300'
                      }`}
                      style={{ width: `${activity.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>
                    {activity.hoursSpent} of {activity.totalHours} hours
                  </span>
                  <span>Last accessed: {activity.lastAccessed}</span>
                </div>
              </div>

              {activity.status === 'in-progress' && (
                <button className="mt-4 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors text-sm font-medium">
                  Continue Learning
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
