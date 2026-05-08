import React, { useState } from 'react';
import { Check, Clock, Lock } from 'lucide-react';

interface RoadmapStep {
  id: number;
  title: string;
  description: string;
  status: 'completed' | 'in-progress' | 'upcoming';
  progress: number;
  icon: React.ReactNode;
}

const roadmapSteps: RoadmapStep[] = [
  {
    id: 1,
    title: 'Learn React Fundamentals',
    description: 'Master JSX, components, hooks, and state management',
    status: 'completed',
    progress: 100,
    icon: <Check className="text-green-500" />,
  },
  {
    id: 2,
    title: 'Master Advanced Patterns',
    description: 'Learn compound components, render props, custom hooks',
    status: 'in-progress',
    progress: 65,
    icon: <Clock className="text-blue-500" />,
  },
  {
    id: 3,
    title: 'TypeScript Integration',
    description: 'Type your React components and improve code quality',
    status: 'upcoming',
    progress: 0,
    icon: <Lock className="text-gray-400" />,
  },
  {
    id: 4,
    title: 'Performance Optimization',
    description: 'Learn memoization, code splitting, and lazy loading',
    status: 'upcoming',
    progress: 0,
    icon: <Lock className="text-gray-400" />,
  },
  {
    id: 5,
    title: 'Build Real Projects',
    description: 'Create 2-3 production-level applications',
    status: 'upcoming',
    progress: 0,
    icon: <Lock className="text-gray-400" />,
  },
];

export default function Roadmap() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-50 border-green-200';
      case 'in-progress':
        return 'bg-blue-50 border-blue-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Your Career Roadmap</h1>
        <p className="text-gray-600 mt-1">Follow a structured learning path to reach your goals</p>
      </div>

      <div className="max-w-2xl">
        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-6 top-0 bottom-0 w-1 bg-gray-200"></div>

          {/* Steps */}
          <div className="space-y-4">
            {roadmapSteps.map((step) => (
              <div key={step.id} className="relative pl-20">
                {/* Timeline Dot */}
                <div
                  className={`absolute left-0 top-6 w-12 h-12 rounded-full flex items-center justify-center bg-white border-4 ${
                    step.status === 'completed'
                      ? 'border-green-500'
                      : step.status === 'in-progress'
                      ? 'border-blue-500'
                      : 'border-gray-300'
                  }`}
                >
                  {step.icon}
                </div>

                {/* Card */}
                <div
                  className={`border rounded-lg p-6 cursor-pointer transition-all hover:shadow-md ${getStatusColor(
                    step.status
                  )}`}
                  onClick={() => toggleExpand(step.id)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900">{step.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadgeColor(
                        step.status
                      )}`}
                    >
                      {step.status === 'completed'
                        ? 'Completed'
                        : step.status === 'in-progress'
                        ? 'In Progress'
                        : 'Upcoming'}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-gray-600">Progress</span>
                      <span className="text-xs font-bold text-gray-900">{step.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          step.status === 'completed'
                            ? 'bg-green-500'
                            : step.status === 'in-progress'
                            ? 'bg-blue-500'
                            : 'bg-gray-300'
                        }`}
                        style={{ width: `${step.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Expandable Content */}
                  {expandedId === step.id && (
                    <div className="mt-4 pt-4 border-t border-gray-300">
                      <h4 className="font-semibold text-gray-900 mb-2">Learning Resources:</h4>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li>• Complete online course on {step.title.toLowerCase()}</li>
                        <li>• Build 2-3 projects to practice</li>
                        <li>• Join community forums for support</li>
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
