import { BookOpen, Clock, Star, Users, Award, Search } from 'lucide-react';
import { useState } from 'react';

interface Course {
  id: number;
  title: string;
  platform: string;
  category: string;
  difficulty: string;
  rating: number;
  students: number;
  duration: string;
  price: string;
  image: string;
}

const courses: Course[] = [
  {
    id: 1,
    title: 'Advanced React & TypeScript',
    platform: 'Udemy',
    category: 'Frontend',
    difficulty: 'Advanced',
    rating: 4.8,
    students: 12500,
    duration: '32 hours',
    price: '$79.99',
    image: 'React',
  },
  {
    id: 2,
    title: 'System Design Masterclass',
    platform: 'Coursera',
    category: 'Backend',
    difficulty: 'Advanced',
    rating: 4.9,
    students: 8234,
    duration: '40 hours',
    price: '$99.99',
    image: 'System',
  },
  {
    id: 3,
    title: 'Node.js Complete Guide',
    platform: 'Udemy',
    category: 'Backend',
    difficulty: 'Intermediate',
    rating: 4.7,
    students: 15600,
    duration: '25 hours',
    price: '$59.99',
    image: 'Node.js',
  },
  {
    id: 4,
    title: 'AWS Solutions Architect',
    platform: 'AWS',
    category: 'Cloud',
    difficulty: 'Advanced',
    rating: 4.8,
    students: 9800,
    duration: '35 hours',
    price: '$129.99',
    image: 'AWS',
  },
  {
    id: 5,
    title: 'Python for Data Science',
    platform: 'DataCamp',
    category: 'Data Science',
    difficulty: 'Intermediate',
    rating: 4.6,
    students: 22000,
    duration: '28 hours',
    price: '$49.99',
    image: 'Python',
  },
  {
    id: 6,
    title: 'Docker & Kubernetes',
    platform: 'Linux Academy',
    category: 'DevOps',
    difficulty: 'Intermediate',
    rating: 4.7,
    students: 11200,
    duration: '30 hours',
    price: '$69.99',
    image: 'Docker',
  },
];

export default function BrowseCourses() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');

  const categories = ['All', 'Frontend', 'Backend', 'Cloud', 'Data Science', 'DevOps'];
  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.platform.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'All' || course.difficulty === selectedDifficulty;

    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Browse Courses</h1>
        <p className="text-gray-600 mt-1">Explore thousands of courses to enhance your skills</p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Category</label>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    selectedCategory === category
                      ? 'bg-indigo-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Difficulty</label>
            <div className="flex flex-wrap gap-2">
              {difficulties.map((difficulty) => (
                <button
                  key={difficulty}
                  onClick={() => setSelectedDifficulty(difficulty)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    selectedDifficulty === difficulty
                      ? 'bg-indigo-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {difficulty}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <div key={course.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
            <div className="h-32 bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center text-white font-bold text-lg">
              {course.image}
            </div>

            <div className="p-4">
              <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{course.title}</h3>
              <p className="text-sm text-gray-600 mb-3">{course.platform}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2">
                  <Award size={16} className="text-indigo-500" />
                  <span className="text-sm text-gray-600">{course.category}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-indigo-500" />
                  <span className="text-sm text-gray-600">{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-indigo-500" />
                  <span className="text-sm text-gray-600">{course.students.toLocaleString()} students</span>
                </div>
              </div>

              <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
                <div className="flex items-center gap-1">
                  <Star size={16} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-sm font-semibold text-gray-900">{course.rating}</span>
                </div>
                <span
                  className={`text-xs font-semibold px-2 py-1 rounded ${
                    course.difficulty === 'Advanced'
                      ? 'bg-red-50 text-red-700'
                      : course.difficulty === 'Intermediate'
                      ? 'bg-yellow-50 text-yellow-700'
                      : 'bg-green-50 text-green-700'
                  }`}
                >
                  {course.difficulty}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900">{course.price}</span>
                <button className="px-3 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors text-sm font-medium">
                  Enroll
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="mx-auto text-gray-400 mb-4" size={40} />
          <p className="text-gray-600">No courses found matching your criteria</p>
        </div>
      )}
    </div>
  );
}
