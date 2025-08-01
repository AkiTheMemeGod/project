import React from 'react';
import { Heart, Leaf, Shield, Star, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50 relative overflow-hidden pt-16">
      {/* Floating Medical Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 animate-float">
          <Heart className="w-8 h-8 text-blue-300 opacity-60" />
        </div>
        <div className="absolute top-40 right-20 animate-float-delayed">
          <Leaf className="w-10 h-10 text-emerald-300 opacity-60" />
        </div>
        <div className="absolute bottom-40 left-20 animate-bounce">
          <Shield className="w-6 h-6 text-blue-400 opacity-50" />
        </div>
        <div className="absolute top-60 right-40 animate-pulse">
          <Star className="w-4 h-4 text-emerald-400 opacity-70" />
        </div>
        <div className="absolute bottom-60 right-10 animate-float">
          <Sparkles className="w-7 h-7 text-blue-300 opacity-50" />
        </div>
      </div>

      <div className="container mx-auto px-4 h-full flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* Content */}
          <div className="space-y-8 animate-slide-up">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-blue-100 px-4 py-2 rounded-full">
                <Leaf className="w-4 h-4 text-emerald-600" />
                <span className="text-sm font-medium text-blue-800">Natural Healing Expert</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Your Journey to
                <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent block">
                  Natural Wellness
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Experience the gentle power of homeopathic medicine with personalized care 
                that treats the whole person, not just symptoms.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-full font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 shadow-lg">
                Book Consultation
              </button>
              <button className="border-2 border-emerald-600 text-emerald-600 px-8 py-4 rounded-full font-semibold hover:bg-emerald-600 hover:text-white transition-all duration-300">
                Learn More
              </button>
            </div>

            <div className="flex items-center space-x-8 pt-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">3+</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-600">50+</div>
                <div className="text-sm text-gray-600">Happy Patients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">98%</div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Doctor Image */}
          <div className="relative flex justify-center lg:justify-end animate-fade-in-delayed">
            <div className="relative">
              {/* Background Circle */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-200 to-emerald-200 rounded-full scale-110 opacity-20"></div>
              
              {/* Doctor Image Container */}
                <div className="relative w-50 h-85 lg:w-50 lg:h-120 rounded-full overflow-hidden bg-gradient-to-br from-blue-100 to-emerald-100 flex items-end justify-center shadow-2xl">
                <img
                  src="src/public/sruthi.png"
                  alt="Dr. Sruthi Kumar"
                  className="w-full h-full object-cover object-center scale-110"
                  style={{ transform: 'translate(-20px, 30px) scale(1)' }}
                />
                
                {/* Cutout Overlay Effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-blue-50/20"></div>
              </div>

              {/* Floating Credentials */}
              <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-2xl shadow-lg animate-float">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium">Available Today</span>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 bg-white p-4 rounded-2xl shadow-lg animate-float-delayed">
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-600">BHMS</div>
                  <div className="text-xs text-gray-600">Certified</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;