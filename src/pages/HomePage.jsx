/* eslint-disable no-unused-vars */
// pages/Home.jsx
import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { FeatureCard } from '../components/FeatureCard';
import { Users, MessageSquare, Briefcase, BookOpen, Zap, Shield } from 'lucide-react';

const Home = () => {
  // Feature data
  const features = [
    {
      icon: Users,
      title: 'Connect with Peers',
      description: 'Find and connect with students in your courses, major, or interests. Build meaningful relationships that last beyond the classroom.',
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      icon: Briefcase,
      title: 'Collaborate on Projects',
      description: 'Find team members for class projects, hackathons, or research. Share your skills and learn from others.',
      gradient: 'from-purple-500 to-purple-600'
    },
    {
      icon: BookOpen,
      title: 'Join Study Groups',
      description: 'Discover or create study groups for your courses. Share notes, resources, and prepare for exams together.',
      gradient: 'from-pink-500 to-pink-600'
    },
    {
      icon: MessageSquare,
      title: 'Share Ideas & Posts',
      description: 'Post updates, ask questions, share opportunities, and engage in discussions with your campus community.',
      gradient: 'from-indigo-500 to-indigo-600'
    },
    {
      icon: Zap,
      title: 'Stay Updated',
      description: 'Never miss important announcements, events, or opportunities. Get notified about what matters to you.',
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Shield,
      title: 'Safe & Private',
      description: 'Your data is secure and your privacy is protected. Connect with verified students from your university only.',
      gradient: 'from-green-500 to-green-600'
    }
  ];

  // Smooth scroll to section
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <HeroSection />

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Everything You Need to
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Thrive on Campus
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Campus Connect brings together all the tools you need to connect, collaborate, and succeed in your university journey.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <FeatureCard {...feature} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Ready to Join Your Campus Community?
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Thousands of students are already connecting, collaborating, and growing together. Don't miss out on the opportunities waiting for you.
          </p>
          <button
            onClick={() => window.location.href = '/feed'}
            className="px-10 py-4 bg-white text-purple-600 font-bold rounded-full shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-200 text-lg"
          >
            Get Started Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Campus Connect
              </h3>
              <p className="text-gray-600 mt-1">Building stronger campus communities</p>
            </div>
            <div className="flex space-x-6 text-sm text-gray-600">
              <a href="#" className="hover:text-blue-600 transition-colors">About</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Terms</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Support</a>
            </div>
          </div>
          <div className="mt-8 text-center text-sm text-gray-500">
            © 2025 Campus Connect. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;