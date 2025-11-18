import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Search, Mail, Phone } from 'lucide-react';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Directory() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [searchQuery, setSearchQuery] = useState('');

  const employees = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      designation: 'Chief Executive Officer',
      department: 'Executive',
      email: 'rajesh.kumar@kggroup.com',
      phone: '+91 98765 43210',
      image: 'https://images.unsplash.com/photo-1425421669292-0c3da3b8f529?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlcnNvbnxlbnwxfHx8fDE3NjA3NTM4MjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      id: 2,
      name: 'Priya Sharma',
      designation: 'Head of Human Resources',
      department: 'HR',
      email: 'priya.sharma@kggroup.com',
      phone: '+91 98765 43211',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
    },
    {
      id: 3,
      name: 'Amit Patel',
      designation: 'Chief Technology Officer',
      department: 'Technology',
      email: 'amit.patel@kggroup.com',
      phone: '+91 98765 43212',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
    },
    {
      id: 4,
      name: 'Sneha Reddy',
      designation: 'Director of Operations',
      department: 'Operations',
      email: 'sneha.reddy@kggroup.com',
      phone: '+91 98765 43213',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
    },
    {
      id: 5,
      name: 'Vikram Singh',
      designation: 'Finance Manager',
      department: 'Finance',
      email: 'vikram.singh@kggroup.com',
      phone: '+91 98765 43214',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    },
    {
      id: 6,
      name: 'Neha Gupta',
      designation: 'Marketing Head',
      department: 'Marketing',
      email: 'neha.gupta@kggroup.com',
      phone: '+91 98765 43215',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    },
    {
      id: 7,
      name: 'Arjun Mehta',
      designation: 'Senior Engineer',
      department: 'Technology',
      email: 'arjun.mehta@kggroup.com',
      phone: '+91 98765 43216',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    },
    {
      id: 8,
      name: 'Kavya Iyer',
      designation: 'HR Executive',
      department: 'HR',
      email: 'kavya.iyer@kggroup.com',
      phone: '+91 98765 43217',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
    },
  ];

  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.designation.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="directory" className="py-20 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-[#0A1F44] mb-4">Employee Directory</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#0A1F44] to-[#1E3A8A] mx-auto mb-6"></div>
          <p className="text-gray-700 max-w-2xl mx-auto mb-8">
            Connect with our talented team members across the organization.
          </p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-md mx-auto relative"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <Input
              type="text"
              placeholder="Search by name, designation, or department..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 py-6 rounded-full border-2 border-gray-200 focus:border-[#1E3A8A] transition-colors"
            />
          </motion.div>
        </motion.div>

        {/* Employee Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredEmployees.map((employee, index) => (
            <motion.div
              key={employee.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              <div className="text-center">
                <div className="relative inline-block mb-4">
                  <ImageWithFallback
                    src={employee.image}
                    alt={employee.name}
                    className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
                  />
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white"></div>
                </div>

                <h4 className="text-[#0A1F44] mb-2">{employee.name}</h4>
                <p className="text-sm text-gray-600 mb-1">{employee.designation}</p>
                <span className="inline-block px-3 py-1 bg-gradient-to-r from-[#0A1F44] to-[#1E3A8A] text-white rounded-full text-xs mb-4">
                  {employee.department}
                </span>

                <div className="space-y-2">
                  <div className="flex items-center justify-center gap-2 text-xs text-gray-600">
                    <Mail size={14} />
                    <span className="truncate">{employee.email}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-xs text-gray-600">
                    <Phone size={14} />
                    <span>{employee.phone}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredEmployees.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-gray-500">No employees found matching your search.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}