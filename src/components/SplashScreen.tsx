import React from 'react';
import { Heart, Stethoscope, Cross } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  React.useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-emerald-600 flex items-center justify-center z-50 animate-pulse">
      <div className="text-center">
        <div className="flex justify-center space-x-4 mb-8">
          <div className="animate-bounce delay-0">
            <Cross className="w-12 h-12 text-white" />
          </div>
          <div className="animate-bounce delay-150">
            <Heart className="w-12 h-12 text-white" />
          </div>
          <div className="animate-bounce delay-300">
            <Stethoscope className="w-12 h-12 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-white mb-2 animate-fade-in">
          Dr. Sruthi Kumar
        </h1>
        <p className="text-xl text-blue-100 animate-fade-in delay-500">
          Homeopathic Medicine & Wellness
        </p>
        <div className="mt-8 w-32 h-1 bg-white rounded-full mx-auto animate-pulse"></div>
      </div>
    </div>
  );
};

export default SplashScreen;