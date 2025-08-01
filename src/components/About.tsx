import React from 'react';
import { Award, Book, Users, Heart } from 'lucide-react';

const About: React.FC = () => {
  const achievements = [
    {
      icon: Award,
      title: "Board Certified",
      description: "Homeopathic Medicine & Natural Healing"
    },
    {
      icon: Book,
      title: "Published Author",
      description: "3 books on holistic wellness approaches"
    },
    {
      icon: Users,
      title: "Teaching Faculty",
      description: "Professor at National College of Medicine"
    },
    {
      icon: Heart,
      title: "Patient Advocate",
      description: "Champion for accessible natural healthcare"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-emerald-100 px-4 py-2 rounded-full">
                <Heart className="w-4 h-4 text-emerald-600" />
                <span className="text-sm font-medium text-emerald-800">About Dr. Sruthi Kumar</span>
              </div>
              <h2 className="text-4xl font-bold text-gray-900">
                Dedicated to Your
                <span className="text-emerald-600 block">Natural Health Journey</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                With over 3+ years of experience in homeopathic medicine, I believe in treating 
                the whole person—mind, body, and spirit. My approach combines traditional 
                homeopathic principles with modern wellness practices to help you achieve 
                optimal health naturally.
              </p>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-900">My Philosophy</h3>
              <p className="text-gray-600 leading-relaxed">
                Every patient is unique, and so is their path to healing. I take time to 
                understand your individual constitution, lifestyle, and health goals to 
                create personalized treatment plans that address root causes, not just symptoms.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                  <div className="flex-shrink-0">
                    <achievement.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{achievement.title}</h4>
                    <p className="text-sm text-gray-600">{achievement.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Credentials */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-blue-50 to-emerald-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Education & Credentials</h3>
              <div className="space-y-4">
                <div className="border-l-4 border-blue-600 pl-4">
                  <h4 className="font-semibold text-gray-900">Higher Secondary</h4>
                  <p className="text-gray-600">St. John's Besant nagar, Chennai - 2010 - 2020</p>
                </div>
                <div className="border-l-4 border-blue-600 pl-4">
                  <h4 className="font-semibold text-gray-900">Batchelors of Homeopathic Medical Science (BHMS)</h4>
                  <p className="text-gray-600">Maria Homoeopathy Medical College - Nagercoil, 2020 - 2025</p>
                </div>

              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Professional Memberships</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">American Institute of Homeopathy</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                  <span className="text-gray-700">Council for Homeopathic Certification</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">National Center for Homeopathy</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                  <span className="text-gray-700">International Association for Healthcare</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;