import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#0A1F44] to-[#1E3A8A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white text-[#0A1F44] px-4 py-2 rounded-lg inline-block mb-4">
              <span className="text-2xl tracking-wider">KG-ONE</span>
            </div>
            <p className="text-white/80 mb-4">
              Empowering the workforce of KG Group with innovative employee management solutions.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Instagram size={20} />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-white/80 hover:text-white transition-colors">
                  About Organization
                </a>
              </li>
              <li>
                <a href="#hr-policy" className="text-white/80 hover:text-white transition-colors">
                  HR Policy
                </a>
              </li>
              <li>
                <a href="#directory" className="text-white/80 hover:text-white transition-colors">
                  Directory
                </a>
              </li>
              <li>
                <a href="#hierarchy" className="text-white/80 hover:text-white transition-colors">
                  Hierarchy
                </a>
              </li>
              <li>
                <a href="#news" className="text-white/80 hover:text-white transition-colors">
                  Achievements
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-white mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors">
                  Employee Portal
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors">
                  HR Helpdesk
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors">
                  Learning Center
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors">
                  Terms of Use
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-white mb-4">Contact HR</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail className="text-white/80 mt-1 flex-shrink-0" size={18} />
                <a
                  href="mailto:hr@kggroup.com"
                  className="text-white/80 hover:text-white transition-colors"
                >
                  hr@kggroup.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="text-white/80 mt-1 flex-shrink-0" size={18} />
                <span className="text-white/80">+91 12345 67890</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="text-white/80 mt-1 flex-shrink-0" size={18} />
                <span className="text-white/80">
                  KG Group Headquarters,
                  <br />
                  Business District, India
                </span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/80 text-center md:text-left">
              © 2025 KG Group. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-white/80 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <span className="text-white/40">|</span>
              <a href="#" className="text-white/80 hover:text-white transition-colors">
                Terms of Use
              </a>
              <span className="text-white/40">|</span>
              <a href="#" className="text-white/80 hover:text-white transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}