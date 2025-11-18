import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Target, Users, Award, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AboutOrganization() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const values = [
    {
      icon: Target,
      title: 'Our Vision',
      description: 'To be a global leader in innovation and excellence across all industries we serve.',
    },
    {
      icon: Users,
      title: 'People First',
      description: 'Our employees are our greatest asset, and we invest in their growth and development.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for excellence in everything we do, from products to customer service.',
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'Continuously pushing boundaries and embracing new technologies for sustainable growth.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-[#0A1F44] mb-4">About KG Group</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#0A1F44] to-[#1E3A8A] mx-auto"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1666541679286-1cf6b3434483?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBvZmZpY2UlMjBidWlsZGluZ3xlbnwxfHx8fDE3NjA3MTc3NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="KG Group Building"
              className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-[#0A1F44]">Building Excellence Since Inception</h3>
            <p className="text-gray-700 leading-relaxed">
              KG Group is a diversified conglomerate with a strong presence across multiple sectors including 
              manufacturing, technology, infrastructure, and services. With decades of experience and a commitment 
              to innovation, we continue to set benchmarks in quality and customer satisfaction.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Our journey is defined by our unwavering commitment to excellence, integrity, and sustainable growth. 
              We believe in creating value for all our stakeholders - employees, customers, partners, and the 
              communities we serve.
            </p>
            <p className="text-gray-700 leading-relaxed">
              At KG Group, we foster a culture of innovation and continuous improvement. Our employee management 
              system, KG-ONE, reflects our dedication to empowering our workforce with the best tools and resources 
              for professional development and organizational efficiency.
            </p>
          </motion.div>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              className="text-center p-6 rounded-xl bg-gradient-to-br from-[#0A1F44]/5 to-[#1E3A8A]/5 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#0A1F44] to-[#1E3A8A] rounded-full mb-4">
                <value.icon className="text-white" size={28} />
              </div>
              <h4 className="text-[#0A1F44] mb-3">{value.title}</h4>
              <p className="text-gray-600">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}