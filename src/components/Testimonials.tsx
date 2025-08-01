import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Emily Chen",
      condition: "Chronic Migraines",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
      testimonial: "After years of conventional treatments, Dr. Johnson's homeopathic approach finally gave me relief from chronic migraines. I've been migraine-free for 8 months now!",
      rating: 5
    },
    {
      name: "Michael Rodriguez",
      condition: "Anxiety & Stress",
      image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
      testimonial: "Dr. Johnson helped me overcome severe anxiety without harsh medications. Her holistic approach addressed not just symptoms but the root causes. Life-changing!",
      rating: 5
    },
    {
      name: "Sarah Williams",
      condition: "Digestive Issues",
      image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
      testimonial: "My digestive problems plagued me for years. Through Dr. Johnson's constitutional treatment, I now enjoy food again without pain or discomfort.",
      rating: 5
    },
    {
      name: "David Thompson",
      condition: "Chronic Fatigue",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg",
      testimonial: "I was skeptical about homeopathy, but Dr. Johnson's expertise and caring approach helped me regain my energy and zest for life. Highly recommended!",
      rating: 5
    },
    {
      name: "Lisa Park",
      condition: "Hormonal Imbalance",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg",
      testimonial: "Dr. Johnson's understanding of women's health is exceptional. She helped balance my hormones naturally, and I feel like myself again.",
      rating: 5
    },
    {
      name: "James Foster",
      condition: "Sleep Disorders",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg",
      testimonial: "After months of poor sleep, Dr. Johnson's treatment helped me achieve deep, restful sleep naturally. No more sleeping pills needed!",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-emerald-100 px-4 py-2 rounded-full mb-4">
            <Star className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-medium text-emerald-800">Patient Stories</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Real Results,
            <span className="text-emerald-600 block">Real People</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover how homeopathic medicine has transformed the lives of our patients, 
            helping them achieve lasting health and wellness naturally.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-emerald-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 relative"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-blue-200" />
              
              <div className="flex items-center space-x-4 mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-md"
                />
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-emerald-600">{testimonial.condition}</p>
                  <div className="flex space-x-1 mt-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed italic">
                "{testimonial.testimonial}"
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-emerald-600 text-white p-8 rounded-2xl max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Join Our Success Stories</h3>
            <p className="text-blue-100 mb-6 text-lg">
              Take the first step towards natural healing and optimal wellness. 
              Your journey to better health starts with a single consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300">
                Book Your Appointment
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300">
                Read More Stories
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;