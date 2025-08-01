import React from 'react';
import { Leaf, Heart, Shield, Sparkles, User, Zap } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: Heart,
      title: "Constitutional Homeopathy",
      description: "Personalized treatment based on your unique physical, mental, and emotional constitution.",
      features: ["Individual assessment", "Custom remedy selection", "Long-term wellness plan"]
    },
    {
      icon: Leaf,
      title: "Acute Care Treatment",
      description: "Natural remedies for common acute conditions like colds, flu, injuries, and stress.",
      features: ["Quick relief", "Natural healing", "No side effects"]
    },
    {
      icon: Shield,
      title: "Chronic Disease Management",
      description: "Holistic approach to managing chronic conditions through constitutional treatment.",
      features: ["Root cause analysis", "Gradual improvement", "Lifestyle guidance"]
    },
    {
      icon: User,
      title: "Women's Health",
      description: "Specialized care for women's health issues including hormonal balance and reproductive health.",
      features: ["Hormonal balance", "Pregnancy support", "Menopause care"]
    },
    {
      icon: Sparkles,
      title: "Pediatric Homeopathy",
      description: "Gentle, safe homeopathic treatments specifically designed for infants and children.",
      features: ["Safe for children", "Immune support", "Behavioral balance"]
    },
    {
      icon: Zap,
      title: "Mental & Emotional Wellness",
      description: "Natural support for anxiety, depression, stress, and emotional imbalances.",
      features: ["Emotional balance", "Stress relief", "Mental clarity"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-100 px-4 py-2 rounded-full mb-4">
            <Leaf className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-medium text-blue-800">Our Services</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Comprehensive
            <span className="text-blue-600 block">Natural Healthcare</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From acute care to chronic disease management, we offer a full spectrum 
            of homeopathic treatments tailored to your individual needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-100 to-emerald-100 rounded-2xl mb-6">
                <service.icon className="w-8 h-8 text-blue-600" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <span className="text-sm text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className="mt-6 w-full bg-gradient-to-r from-blue-600 to-emerald-600 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-emerald-700 transition-all duration-300">
                Learn More
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white p-8 rounded-2xl shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Not Sure Which Treatment is Right for You?
            </h3>
            <p className="text-gray-600 mb-6">
              Schedule a free 15-minute consultation to discuss your health concerns 
              and learn how homeopathy can help you achieve optimal wellness.
            </p>
            <button className="bg-gradient-to-r from-emerald-600 to-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:from-emerald-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105">
              Schedule Free Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;