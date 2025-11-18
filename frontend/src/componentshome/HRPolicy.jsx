import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Clock, 
  Calendar, 
  Shield, 
  Heart, 
  GraduationCap, 
  Briefcase 
} from 'lucide-react';

export function HRPolicy() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const policies = [
    {
      icon: Clock,
      title: 'Attendance & Punctuality',
      description: 'Flexible work hours with core hours from 10 AM - 4 PM. Remote work options available for eligible positions.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Calendar,
      title: 'Leave Management',
      description: '24 days annual leave, sick leave, and special leave provisions. Easy online leave application system.',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Shield,
      title: 'Employee Conduct',
      description: 'Professional behavior, mutual respect, and adherence to company values in all interactions.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Heart,
      title: 'Work-Life Balance',
      description: 'Wellness programs, mental health support, and employee assistance programs for holistic well-being.',
      color: 'from-pink-500 to-pink-600',
    },
    {
      icon: GraduationCap,
      title: 'Learning & Development',
      description: 'Continuous training opportunities, skill development programs, and career advancement support.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: Briefcase,
      title: 'Performance Management',
      description: 'Regular performance reviews, transparent feedback system, and merit-based recognition.',
      color: 'from-indigo-500 to-indigo-600',
    },
  ];

  return (
    <section id="hr-policy" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-[#0A1F44] mb-4">HR Policies</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#0A1F44] to-[#1E3A8A] mx-auto mb-6"></div>
          <p className="text-gray-700 max-w-2xl mx-auto">
            Our comprehensive HR policies are designed to create a supportive, fair, and productive work environment for all employees.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {policies.map((policy, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <motion.div
                className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${policy.color} rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <policy.icon className="text-white" size={28} />
              </motion.div>
              
              <h3 className="text-[#0A1F44] mb-4 group-hover:text-[#1E3A8A] transition-colors">
                {policy.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {policy.description}
              </p>

              <motion.div
                className={`h-1 bg-gradient-to-r ${policy.color} mt-6 rounded-full`}
                initial={{ width: 0 }}
                animate={isInView ? { width: '100%' } : { width: 0 }}
                transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <div className="inline-block bg-white rounded-2xl p-6 shadow-lg">
            <p className="text-gray-700">
              📄 For complete HR policy documentation, please contact{' '}
              <a href="mailto:hr@kggroup.com" className="text-[#1E3A8A] hover:underline">
                hr@kggroup.com
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}