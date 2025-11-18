import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, TrendingUp, Award, Rocket } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function News() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [currentIndex, setCurrentIndex] = useState(0);

  const newsItems = [
    {
      icon: Rocket,
      title: '🎉 KG Group launches Employee Wellness Program',
      description: 'Introducing comprehensive wellness initiatives including mental health support, fitness programs, and work-life balance resources for all employees.',
      date: 'October 15, 2025',
      category: 'Wellness',
      image: 'https://images.unsplash.com/photo-1601509876296-aba16d4c10a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc2MDY5NzY5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      icon: TrendingUp,
      title: '📢 Upcoming Townhall on Corporate Strategy 2025',
      description: 'Join us for an interactive session with leadership to discuss our vision, goals, and strategic roadmap for the upcoming year.',
      date: 'October 25, 2025',
      category: 'Event',
      image: 'https://images.unsplash.com/photo-1630283017802-785b7aff9aac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzYwNzY3NDM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      icon: Award,
      title: '🏆 KG Group Recognized as "Best Employer 2024"',
      description: 'Proud to receive the Best Employer Award for our commitment to employee development, workplace culture, and innovation.',
      date: 'October 10, 2025',
      category: 'Achievement',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1080',
    },
    {
      icon: Rocket,
      title: '💼 New Learning & Development Portal Launched',
      description: 'Access hundreds of courses, certifications, and training programs to enhance your skills and advance your career.',
      date: 'October 5, 2025',
      category: 'Technology',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1080',
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % newsItems.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + newsItems.length) % newsItems.length);
  };

  return (
    <section id="news" className="py-20 bg-gradient-to-br from-gray-50 to-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-[#0A1F44] mb-4">Achivements</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#0A1F44] to-[#1E3A8A] mx-auto mb-6"></div>
          <p className="text-gray-700 max-w-2xl mx-auto">
            Stay updated with the latest Achivements from KG Group.
          </p>
        </motion.div>

        {/* Featured News - Large Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mb-12"
        >
          <div className="relative overflow-hidden rounded-3xl shadow-2xl">
            <ImageWithFallback
              src={newsItems[currentIndex].image}
              alt={newsItems[currentIndex].title}
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-white">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <span className="px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full">
                    {newsItems[currentIndex].category}
                  </span>
                  <div className="flex items-center gap-2 text-white/90">
                    <Calendar size={16} />
                    <span>{newsItems[currentIndex].date}</span>
                  </div>
                </div>
                
                <h3 className="text-white mb-4 text-2xl md:text-4xl">
                  {newsItems[currentIndex].title}
                </h3>
                
                <p className="text-white/90 text-lg max-w-3xl">
                  {newsItems[currentIndex].description}
                </p>
              </motion.div>
            </div>

            {/* Navigation Buttons */}
            <Button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white rounded-full p-3"
            >
              <ChevronLeft size={24} />
            </Button>
            <Button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white rounded-full p-3"
            >
              <ChevronRight size={24} />
            </Button>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {newsItems.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-[#1E3A8A] w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* News Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {newsItems.map((news, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 cursor-pointer"
              onClick={() => setCurrentIndex(index)}
            >
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-[#0A1F44] to-[#1E3A8A] rounded-xl mb-4">
                <news.icon className="text-white" size={24} />
              </div>
              
              <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs mb-3">
                {news.category}
              </span>
              
              <h4 className="text-[#0A1F44] mb-2 line-clamp-2">
                {news.title}
              </h4>
              
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Calendar size={14} />
                <span>{news.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}