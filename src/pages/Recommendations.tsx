
import { ArrowRight, Star } from 'lucide-react';

const careerSuggestions = [
  {
    title: 'Senior Frontend Developer',
    match: '92%',
    description: 'Lead frontend projects with React expertise',
  },
  {
    title: 'Full Stack Engineer',
    match: '88%',
    description: 'Work across the entire stack with Node.js',
  },
  {
    title: 'Tech Lead',
    match: '82%',
    description: 'Lead technical teams and architecture decisions',
  },
  {
    title: 'Solutions Architect',
    match: '78%',
    description: 'Design scalable systems for enterprise clients',
  },
];

const courses = [
  {
    title: 'Advanced React Patterns',
    platform: 'Udemy',
    difficulty: 'Advanced',
    rating: 4.8,
  },
  {
    title: 'System Design Masterclass',
    platform: 'Coursera',
    difficulty: 'Advanced',
    rating: 4.9,
  },
  {
    title: 'Cloud Architecture on AWS',
    platform: 'Pluralsight',
    difficulty: 'Intermediate',
    rating: 4.7,
  },
  {
    title: 'TypeScript Deep Dive',
    platform: 'Egghead',
    difficulty: 'Intermediate',
    rating: 4.8,
  },
];

const projects = [
  {
    title: 'Build a Real-time Chat Application',
    description: 'Create a scalable chat app using Socket.io and React',
  },
  {
    title: 'E-commerce Platform',
    description: 'Full-stack project with payments and inventory management',
  },
  {
    title: 'AI Content Generator',
    description: 'Build a web app that generates content using AI APIs',
  },
  {
    title: 'Data Visualization Dashboard',
    description: 'Interactive dashboard for analytics with D3.js',
  },
];

export default function Recommendations() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Recommendations</h1>
        <p className="text-gray-600 mt-1">Personalized career paths and learning resources</p>
      </div>

      {/* Career Suggestions */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recommended Careers</h2>
        <div className="grid grid-cols-2 gap-6">
          {careerSuggestions.map((career, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-bold text-gray-900">{career.title}</h3>
                <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm font-semibold">
                  {career.match}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-4">{career.description}</p>
              <button className="flex items-center gap-2 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors text-sm font-medium">
                View Roadmap
                <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Courses */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recommended Courses</h2>
        <div className="grid grid-cols-2 gap-6">
          {courses.map((course, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <div className="mb-3">
                <h3 className="font-bold text-gray-900">{course.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{course.platform}</p>
              </div>
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`text-xs font-semibold px-2 py-1 rounded ${
                    course.difficulty === 'Advanced'
                      ? 'bg-red-50 text-red-700'
                      : 'bg-yellow-50 text-yellow-700'
                  }`}
                >
                  {course.difficulty}
                </span>
                <div className="flex items-center gap-1">
                  <Star size={16} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-sm font-semibold text-gray-900">{course.rating}</span>
                </div>
              </div>
              <button className="w-full px-4 py-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors text-sm font-medium">
                Start Course
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Projects */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Portfolio Projects</h2>
        <div className="grid grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <h3 className="font-bold text-gray-900 mb-2">{project.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{project.description}</p>
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium">
                Learn More
                <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
