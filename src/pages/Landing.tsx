import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  BarChart3,
  Zap,
  Users,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'AI-Powered Analysis',
      description: 'Get intelligent insights about your skills and career potential',
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Track Progress',
      description: 'Monitor your learning journey with detailed analytics and charts',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Personalized Paths',
      description: 'Get custom learning recommendations tailored to your goals',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Expert Coaching',
      description: 'Connect with AI-powered career coaches and mentors',
    },
  ];

  const benefits = [
    'Upload and analyze your CV instantly',
    'Get career recommendations based on your skills',
    'Create personalized learning roadmaps',
    'Track skill development in real-time',
    'Join thousands of career seekers',
    'Access exclusive resources and courses',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white bg-opacity-80 backdrop-blur-md border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">AI</span>
            </div>
            <span className="font-bold text-lg text-gray-900">AiCoach</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/login')}
              className="px-6 py-2 text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
            >
              Sign In
            </button>
            <button
              onClick={() => navigate('/login')}
              className="px-6 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors font-medium"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Transform Your Career with AI Coaching
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Upload your CV, get instant analysis, and receive personalized career recommendations powered by artificial intelligence.
              </p>

              <div className="flex gap-4">
                <button
                  onClick={() => navigate('/login')}
                  className="flex items-center gap-2 px-8 py-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors font-semibold"
                >
                  Start Free Trial
                  <ArrowRight size={20} />
                </button>
                <button className="px-8 py-3 border-2 border-indigo-500 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors font-semibold">
                  Watch Demo
                </button>
              </div>

              <p className="text-sm text-gray-500 mt-6">
                ✓ No credit card required · ✓ Free for 30 days · ✓ Cancel anytime
              </p>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-400 to-blue-600 rounded-3xl blur-3xl opacity-20"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
                <div className="space-y-4">
                  <div className="h-3 bg-indigo-500 rounded-full w-1/3"></div>
                  <div className="h-2 bg-gray-200 rounded-full"></div>
                  <div className="h-2 bg-gray-200 rounded-full w-2/3"></div>

                  <div className="pt-6 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <div className="h-2 bg-gray-300 rounded-full flex-1"></div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <div className="h-2 bg-gray-300 rounded-full flex-1"></div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-indigo-500 rounded-full"></div>
                      <div className="h-2 bg-gray-300 rounded-full w-3/4"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-600">Everything you need to advance your career</p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="p-8 bg-gray-50 rounded-2xl border border-gray-200 hover:border-indigo-300 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">Why Choose AiCoach?</h2>
              <div className="space-y-4">
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <p className="text-lg text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-500 to-blue-600 rounded-3xl p-12 text-white">
              <h3 className="text-3xl font-bold mb-6">Success Stories</h3>
              <div className="space-y-6">
                <div>
                  <p className="text-lg mb-2">
                    "AiCoach helped me transition from junior to senior developer in 6 months!"
                  </p>
                  <p className="text-indigo-100">— Sarah Chen, Senior Developer</p>
                </div>
                <div>
                  <p className="text-lg mb-2">
                    "The CV analysis was incredibly insightful. Got 3 job offers in 2 weeks."
                  </p>
                  <p className="text-indigo-100">— Michael Park, Product Manager</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">How It Works</h2>

          <div className="grid grid-cols-3 gap-8">
            <div className="relative">
              <div className="absolute -left-4 top-8 w-8 h-8 bg-indigo-500 text-white rounded-full flex items-center justify-center font-bold">
                1
              </div>
              <div className="pl-8">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Upload Your CV</h3>
                <p className="text-gray-600">
                  Simply upload your CV and let our AI analyze your skills, experience, and expertise.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-4 top-8 w-8 h-8 bg-indigo-500 text-white rounded-full flex items-center justify-center font-bold">
                2
              </div>
              <div className="pl-8">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Get Insights</h3>
                <p className="text-gray-600">
                  Receive detailed analysis of your skills, career gaps, and potential opportunities.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-4 top-8 w-8 h-8 bg-indigo-500 text-white rounded-full flex items-center justify-center font-bold">
                3
              </div>
              <div className="pl-8">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Follow Your Path</h3>
                <p className="text-gray-600">
                  Get a personalized learning roadmap with courses, projects, and career recommendations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-indigo-500 to-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your Career?</h2>
          <p className="text-xl text-indigo-100 mb-8">
            Join thousands of professionals using AiCoach to advance their careers
          </p>
          <button
            onClick={() => navigate('/login')}
            className="px-8 py-4 bg-white text-indigo-600 rounded-lg hover:bg-gray-50 transition-colors font-semibold text-lg"
          >
            Get Started Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 px-6 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Dashboard</a></li>
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">Features</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Follow</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Twitter</a></li>
                <li><a href="#" className="hover:text-white transition">LinkedIn</a></li>
                <li><a href="#" className="hover:text-white transition">GitHub</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p>&copy; 2026 AiCoach. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
