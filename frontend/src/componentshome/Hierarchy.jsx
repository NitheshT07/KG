import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Users } from 'lucide-react';

export function Hierarchy() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const hierarchyData = [
    {
      level: 1,
      positions: [{ title: 'CEO', name: 'Rajesh Kumar', team: 'Executive' }],
    },
    {
      level: 2,
      positions: [
        { title: 'CTO', name: 'Amit Patel', team: 'Technology' },
        { title: 'HR Head', name: 'Priya Sharma', team: 'Human Resources' },
        { title: 'Director Operations', name: 'Sneha Reddy', team: 'Operations' },
      ],
    },
    {
      level: 3,
      positions: [
        { title: 'Engineering Lead', name: 'Arjun Mehta', team: 'Technology' },
        { title: 'Finance Manager', name: 'Vikram Singh', team: 'Finance' },
        { title: 'Marketing Head', name: 'Neha Gupta', team: 'Marketing' },
        { title: 'HR Executive', name: 'Kavya Iyer', team: 'HR' },
      ],
    },
  ];

  return (
    <section id="hierarchy" className="py-20 bg-gradient-to-br from-[#0A1F44] to-[#1E3A8A] relative overflow-hidden" ref={ref}>
      <style>{`
        /* Organizational Hierarchy Connecting Lines */
        .hierarchy-container {
          position: relative;
          padding: 80px 0 0 0;
        }

        .hierarchy-level {
          position: relative;
          margin-bottom: 80px;
        }

        .hierarchy-level:first-child {
          margin-bottom: 80px;
        }

        /* Level 2 - CEO to 3 boxes connections */
        .level-2::before {
          content: '';
          position: absolute;
          top: -50px;
          left: 20%;
          transform: translateX(-50%);
          width: 2px;
          height: 0px;
          background: rgba(255, 255, 255, 0.4);
        }

        .level-2::after {
          content: '';
          position: absolute;
          top: -50px;
          left: 16.67%;
          right: 25.5%;
          height: 2px;
          background: rgba(255, 255, 255, 0.4);
        }

        .level-2 .hierarchy-box::before {
          content: '';
          position: absolute;
          top: -50px;
          left: 34%;
          transform: translateX(-50%);
          width: 2px;
          height: 50px;
          background: rgba(255, 255, 255, 0.4);
        }

        /* Level 3 - HR Head to 4 boxes connections */
        .level-3::before {
          
          transform: translateX(-50%);
          width: 2px;
          height: 40px;
          background: rgba(255, 255, 255, 0.4);
        }

        .level-3::after {
          content: '';
          position: absolute;
          top: -40px;
          left: 12.5%;
          right: 10.7%;
          height: 2px;
          background: rgba(255, 255, 255, 0.4);
        }

        .level-3 .hierarchy-box::before {
          content: '';
          position: absolute;
          top: -40px;
          left: 54%;
          transform: translateX(-50%);
          width: 2px;
          height: 40px;
          background: rgba(255, 255, 255, 0.4);
        }

        /* Mobile responsive - hide connecting lines */
        @media (max-width: 768px) {
          .level-2::before,
          .level-2::after,
          .level-3::before,
          .level-3::after,
          .hierarchy-box::before {
            display: none;
          }
        }
      `}</style>

      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 150 + 50,
              height: Math.random() * 150 + 50,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-white mb-4">Organizational Hierarchy</h2>
          <div className="w-24 h-1 bg-white mx-auto mb-6"></div>
          <p className="text-white/80 max-w-2xl mx-auto">
            Our organizational structure is designed to promote collaboration, efficiency, and clear lines of communication.
          </p>
        </motion.div>

        <div className="hierarchy-container">
          {hierarchyData.map((level, levelIndex) => (
            <motion.div
              key={levelIndex}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: levelIndex * 0.2 }}
              className={`hierarchy-level ${levelIndex === 0 ? 'level-1' : levelIndex === 1 ? 'level-2' : 'level-3'}`}
            >
              <div className={`grid gap-6 ${
                level.positions.length === 1 ? 'grid-cols-1 max-w-md mx-auto' :
                level.positions.length === 2 ? 'grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto' :
                level.positions.length === 3 ? 'grid-cols-1 md:grid-cols-3 max-w-5xl mx-auto' :
                'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
              }`}>
                {level.positions.map((position, posIndex) => (
                  <motion.div
                    key={posIndex}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.6, delay: levelIndex * 0.2 + posIndex * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="relative hierarchy-box"
                  >
                    <div className="bg-white/10 backdrop-blur-sm border-2 border-white/30 rounded-2xl p-6 text-center hover:bg-white/20 transition-all duration-300">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-4">
                        <Users className="text-[#0A1F44]" size={28} />
                      </div>

                      <h4 className="text-white mb-2">{position.title}</h4>
                      <p className="text-white/90 mb-2">{position.name}</p>
                      <span className="inline-block px-3 py-1 bg-white/20 text-white rounded-full text-sm">
                        {position.team}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-white/10 backdrop-blur-sm border border-white/30 rounded-2xl px-8 py-4">
            <p className="text-white">
              📊 Complete organizational chart available on the internal portal
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}