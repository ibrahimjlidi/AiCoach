import { AlertCircle, CheckCircle, Activity, Target } from 'lucide-react';
import { useState } from 'react';

interface SkillAssessment {
  id: number;
  name: string;
  category: string;
  currentLevel: number;
  targetLevel: number;
  questions: number;
  estimatedTime: number;
  status: 'not-started' | 'in-progress' | 'completed';
}

const skillAssessments: SkillAssessment[] = [
  {
    id: 1,
    name: 'React',
    category: 'Frontend',
    currentLevel: 75,
    targetLevel: 90,
    questions: 20,
    estimatedTime: 15,
    status: 'completed',
  },
  {
    id: 2,
    name: 'TypeScript',
    category: 'Frontend',
    currentLevel: 60,
    targetLevel: 85,
    questions: 18,
    estimatedTime: 12,
    status: 'not-started',
  },
  {
    id: 3,
    name: 'Node.js',
    category: 'Backend',
    currentLevel: 70,
    targetLevel: 88,
    questions: 22,
    estimatedTime: 18,
    status: 'in-progress',
  },
  {
    id: 4,
    name: 'System Design',
    category: 'Backend',
    currentLevel: 50,
    targetLevel: 80,
    questions: 25,
    estimatedTime: 20,
    status: 'not-started',
  },
  {
    id: 5,
    name: 'AWS',
    category: 'Cloud',
    currentLevel: 55,
    targetLevel: 85,
    questions: 24,
    estimatedTime: 20,
    status: 'not-started',
  },
  {
    id: 6,
    name: 'Python',
    category: 'Backend',
    currentLevel: 65,
    targetLevel: 90,
    questions: 20,
    estimatedTime: 15,
    status: 'not-started',
  },
];

export default function SkillAssessment() {
  const [selectedSkill, setSelectedSkill] = useState<SkillAssessment | null>(null);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="text-green-500" size={20} />;
      case 'in-progress':
        return <Activity className="text-blue-500" size={20} />;
      default:
        return <AlertCircle className="text-gray-400" size={20} />;
    }
  };

  const categories = Array.from(new Set(skillAssessments.map((s) => s.category)));

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Skill Assessment</h1>
        <p className="text-gray-600 mt-1">Test your knowledge and identify areas for improvement</p>
      </div>

      <div className="grid grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="col-span-2">
          {!selectedSkill ? (
            <div className="space-y-6">
              {categories.map((category) => {
                const categorySkills = skillAssessments.filter((s) => s.category === category);
                return (
                  <div key={category}>
                    <h2 className="text-lg font-bold text-gray-900 mb-4">{category}</h2>
                    <div className="space-y-3">
                      {categorySkills.map((skill) => (
                        <div
                          key={skill.id}
                          onClick={() => setSelectedSkill(skill)}
                          className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-all cursor-pointer hover:border-indigo-300"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <h3 className="font-semibold text-gray-900">{skill.name}</h3>
                            {getStatusIcon(skill.status)}
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-600">Current Level</span>
                              <span className="font-semibold text-gray-900">{skill.currentLevel}%</span>
                            </div>
                            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-blue-500 rounded-full"
                                style={{ width: `${skill.currentLevel}%` }}
                              ></div>
                            </div>

                            <div className="flex items-center justify-between text-xs text-gray-600 mt-2">
                              <span>{skill.questions} questions</span>
                              <span>{skill.estimatedTime} min</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-gray-200 p-8">
              <button
                onClick={() => setSelectedSkill(null)}
                className="text-indigo-500 hover:text-indigo-600 font-medium mb-6"
              >
                ← Back to Skills
              </button>

              <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedSkill.name} Assessment</h2>
              <p className="text-gray-600 mb-6">Test your {selectedSkill.name} knowledge</p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">Questions:</span>
                  <span className="font-semibold text-gray-900">{selectedSkill.questions}</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">Estimated Time:</span>
                  <span className="font-semibold text-gray-900">{selectedSkill.estimatedTime} minutes</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">Current Level:</span>
                  <span className="font-semibold text-gray-900">{selectedSkill.currentLevel}%</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">Target Level:</span>
                  <span className="font-semibold text-green-600">{selectedSkill.targetLevel}%</span>
                </div>
              </div>

              {selectedSkill.status === 'completed' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                  <div className="flex items-center gap-2 text-green-800">
                    <CheckCircle size={20} />
                    <span>You've already completed this assessment</span>
                  </div>
                </div>
              )}

              <button
                className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                  selectedSkill.status === 'completed'
                    ? 'bg-gray-100 text-gray-600 cursor-not-allowed'
                    : 'bg-indigo-500 text-white hover:bg-indigo-600'
                }`}
                disabled={selectedSkill.status === 'completed'}
              >
                {selectedSkill.status === 'completed' ? 'Already Completed' : 'Start Assessment'}
              </button>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="col-span-1">
          <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-8">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Target size={20} className="text-indigo-500" />
              Progress Overview
            </h3>

            <div className="space-y-4">
              {categories.map((category) => {
                const categorySkills = skillAssessments.filter((s) => s.category === category);
                const avgLevel = Math.round(
                  categorySkills.reduce((sum, s) => sum + s.currentLevel, 0) / categorySkills.length
                );

                return (
                  <div key={category}>
                    <p className="text-sm font-medium text-gray-700 mb-2">{category}</p>
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-500 rounded-full"
                        style={{ width: `${avgLevel}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">{avgLevel}% proficiency</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
