// import { useState, useEffect } from 'react';
// import { Menu, X } from 'lucide-react';
// import { motion } from 'framer-motion';
// import { Button } from './ui/button';
// import { Login } from './Login';

// export function Navbar() {
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [isLoginOpen, setIsLoginOpen] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const scrollToSection = (sectionId) => {
//     const element = document.getElementById(sectionId);
//     if (element) {
//       element.scrollIntoView({ behavior: 'smooth' });
//       setIsMobileMenuOpen(false);
//     }
//   };

//   const menuItems = [
//     { label: 'About Organization', id: 'about' },
//     { label: 'HR Policy', id: 'hr-policy' },
//     { label: 'Directory', id: 'directory' },
//     { label: 'Hierarchy', id: 'hierarchy' },
//     { label: 'Achivements', id: 'news' },
//   ];

//   return (
//     <>
//       <motion.nav
//         initial={{ y: -100 }}
//         animate={{ y: 0 }}
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
//           isScrolled
//             ? 'bg-white/95 backdrop-blur-md shadow-lg'
//             : 'bg-transparent'
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-20">
//             {/* Logo */}
//             <motion.div
//               initial={{ opacity: 0, x: -20 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ delay: 0.2 }}
//               className="flex items-center cursor-pointer"
//               onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
//             >
//               <div className="bg-gradient-to-r from-[#0A1F44] to-[#1E3A8A] text-white px-4 py-2 rounded-lg">
//                 <span className="text-2xl tracking-wider">KG-ONE</span>
//               </div>
//             </motion.div>

//             {/* Menu always visible with spacing */}
//             <div className="flex items-center space-x-8">
//               {menuItems.map((item, index) => (
//                 <motion.button
//                   key={item.id}
//                   initial={{ opacity: 0, y: -20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: 0.1 * index }}
//                   onClick={() => scrollToSection(item.id)}
//                   className={`transition-colors duration-200 ${
//                     isScrolled ? 'text-[#0A1F44] hover:text-[#1E3A8A]' : 'text-white hover:text-gray-200'
//                   }`}
//                 >
//                   {item.label}
//                 </motion.button>
//               ))}
//               <motion.div
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 transition={{ delay: 0.5 }}
//               >
//                 <Button
//                   className="bg-gradient-to-r from-[#0A1F44] to-[#1E3A8A] text-white rounded-full px-6 py-2 hover:shadow-[0_0_20px_rgba(30,58,138,0.5)] transition-all duration-300"
//                   onClick={() => setIsLoginOpen(true)}
//                 >
//                   Login
//                 </Button>
//               </motion.div>
//             </div>

//             {/* Mobile Menu Button */}
//             <button
//               className="lg:hidden"
//               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//             >
//               {isMobileMenuOpen ? (
//                 <X className={isScrolled ? 'text-[#0A1F44]' : 'text-white'} size={28} />
//               ) : (
//                 <Menu className={isScrolled ? 'text-[#0A1F44]' : 'text-white'} size={28} />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {isMobileMenuOpen && (
//           <div 
//             className="lg:hidden bg-white shadow-lg" 
//             style={{ 
//               position: 'fixed',
//               top: '80px',
//               left: 0,
//               right: 0,
//               width: '100vw',
//               zIndex: 999,
//               padding: '1.5rem 1rem',
//               display: 'flex',
//               flexDirection: 'column',
//               gap: '1rem',
//               backgroundColor: '#ffffff',
//               minHeight: '300px',
//               boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
//               borderTop: '1px solid rgba(0, 0, 0, 0.1)',
//               overflow: 'visible',
//               boxSizing: 'border-box'
//             }}
//           >
//             <div style={{ 
//               display: 'flex', 
//               flexDirection: 'column', 
//               gap: '1rem',
//               width: '100%',
//               minHeight: '200px'
//             }}>
//               {/* Test: Ensure content area is visible */}
//               <div style={{ color: '#0A1F44', fontSize: '1rem', padding: '0.5rem' }}>
//                 Menu Items ({menuItems.length})
//               </div>
//               {menuItems.map((item) => (
//                 <button
//                   key={item.id}
//                   onClick={() => scrollToSection(item.id)}
//                   style={{ 
//                     display: 'block', 
//                     opacity: 1, 
//                     visibility: 'visible',
//                     color: '#0A1F44',
//                     fontSize: '1rem',
//                     fontWeight: 500,
//                     padding: '0.75rem 1rem',
//                     textAlign: 'left',
//                     width: '100%',
//                     backgroundColor: 'transparent',
//                     border: 'none',
//                     cursor: 'pointer',
//                     margin: 0,
//                     marginBottom: '0.5rem',
//                     WebkitTextFillColor: '#0A1F44',
//                     lineHeight: '1.5'
//                   }}
//                 >
//                   {item.label}
//                 </button>
//               ))}
//               <button
//                 onClick={() => {
//                   setIsLoginOpen(true);
//                   setIsMobileMenuOpen(false);
//                 }}
//                 style={{ 
//                   display: 'block', 
//                   opacity: 1, 
//                   visibility: 'visible',
//                   width: '100%',
//                   marginTop: '0.5rem',
//                   padding: '0.75rem 1.5rem',
//                   background: 'linear-gradient(to right, #0A1F44, #1E3A8A)',
//                   color: 'white',
//                   border: 'none',
//                   borderRadius: '9999px',
//                   cursor: 'pointer',
//                   fontSize: '1rem',
//                   fontWeight: 500,
//                   WebkitTextFillColor: 'white',
//                   textAlign: 'center'
//                 }}
//               >
//                 Login
//               </button>
//             </div>
//           </div>
//         )}
//       </motion.nav>

//       {/* Login Modal */}
//       <Login isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
//     </>
//   );
// }





// import { useState, useEffect } from 'react';
// import { Menu, X } from 'lucide-react';
// import { motion } from 'framer-motion';
// import { Button } from './ui/button';
// import { Login } from './Login';

// export function Navbar() {
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [isLoginOpen, setIsLoginOpen] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   useEffect(() => {
//     // Prevent body scroll when mobile menu is open
//     if (isMobileMenuOpen) {
//       document.body.style.overflow = 'hidden';
//     } else {
//       document.body.style.overflow = 'unset';
//     }
//     return () => {
//       document.body.style.overflow = 'unset';
//     };
//   }, [isMobileMenuOpen]);

//   const scrollToSection = (sectionId) => {
//     const element = document.getElementById(sectionId);
//     if (element) {
//       element.scrollIntoView({ behavior: 'smooth' });
//       setIsMobileMenuOpen(false);
//     }
//   };

//   const menuItems = [
//     { label: 'About Organization', id: 'about' },
//     { label: 'HR Policy', id: 'hr-policy' },
//     { label: 'Directory', id: 'directory' },
//     { label: 'Hierarchy', id: 'hierarchy' },
//     { label: 'Achievements', id: 'news' },
//   ];

//   return (
//     <>
//       <motion.nav
//         initial={{ y: -100 }}
//         animate={{ y: 0 }}
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
//           isScrolled
//             ? 'bg-white/95 backdrop-blur-md shadow-lg'
//             : 'bg-transparent'
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-20">
//             {/* Logo */}
//             <motion.div
//               initial={{ opacity: 0, x: -20 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ delay: 0.2 }}
//               className="flex items-center cursor-pointer"
//               onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
//             >
//               <div className="bg-gradient-to-r from-[#0A1F44] to-[#1E3A8A] text-white px-4 py-2 rounded-lg">
//                 <span className="text-2xl tracking-wider">KG-ONE</span>
//               </div>
//             </motion.div>

//             {/* Desktop Menu - Hidden on mobile */}
//             <div className="hidden lg:flex items-center space-x-8">
//               {menuItems.map((item, index) => (
//                 <motion.button
//                   key={item.id}
//                   initial={{ opacity: 0, y: -20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: 0.1 * index }}
//                   onClick={() => scrollToSection(item.id)}
//                   className={`transition-colors duration-200 font-medium ${
//                     isScrolled ? 'text-[#0A1F44] hover:text-[#1E3A8A]' : 'text-white hover:text-gray-200'
//                   }`}
//                 >
//                   {item.label}
//                 </motion.button>
//               ))}
//               <motion.div
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 transition={{ delay: 0.5 }}
//               >
//                 <Button
//                   className="bg-gradient-to-r from-[#0A1F44] to-[#1E3A8A] text-white rounded-full px-6 py-2 hover:shadow-[0_0_20px_rgba(30,58,138,0.5)] transition-all duration-300"
//                   onClick={() => setIsLoginOpen(true)}
//                 >
//                   Login
//                 </Button>
//               </motion.div>
//             </div>

//             {/* Mobile Menu Button */}
//             <button
//               className="lg:hidden z-[100]"
//               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//               aria-label="Toggle menu"
//             >
//               {isMobileMenuOpen ? (
//                 <X className={isScrolled ? 'text-[#0A1F44]' : 'text-white'} size={28} />
//               ) : (
//                 <Menu className={isScrolled ? 'text-[#0A1F44]' : 'text-white'} size={28} />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu Sidebar - Slides from right */}
//         {isMobileMenuOpen && (
//           <>
//             {/* Backdrop overlay */}
//             <div 
//               className="fixed inset-0 bg-black/50 z-40 lg:hidden"
//               onClick={() => setIsMobileMenuOpen(false)}
//             />
            
//             {/* Sidebar menu */}
//             <div className="lg:hidden bg-white">
//               <div>
//                 {menuItems.map((item) => (
//                   <button
//                     key={item.id}
//                     onClick={() => scrollToSection(item.id)}
//                   >
//                     {item.label}
//                   </button>
//                 ))}
//                 <button
//                   onClick={() => {
//                     setIsLoginOpen(true);
//                     setIsMobileMenuOpen(false);
//                   }}
//                   style={{ 
//                     background: 'linear-gradient(to right, #0A1F44, #1E3A8A)',
//                     color: 'white',
//                   }}
//                 >
//                   Login
//                 </button>
//               </div>
//             </div>
//           </>
//         )}
//       </motion.nav>

//       {/* Login Modal */}
//       <Login isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
//     </>
//   );
// }


import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Login } from './Login';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const menuItems = [
    { label: 'About Organization', id: 'about' },
    { label: 'HR Policy', id: 'hr-policy' },
    { label: 'Directory', id: 'directory' },
    { label: 'Hierarchy', id: 'hierarchy' },
    { label: 'Achievements', id: 'news' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center cursor-pointer z-[10000]"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <div className="bg-gradient-to-r from-[#0A1F44] to-[#1E3A8A] text-white px-4 py-2 rounded-lg">
                <span className="text-2xl tracking-wider">KG-ONE</span>
              </div>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8">
              {menuItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  onClick={() => scrollToSection(item.id)}
                  className={`transition-colors duration-200 font-medium ${
                    isScrolled ? 'text-[#0A1F44] hover:text-[#1E3A8A]' : 'text-white hover:text-gray-200'
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
              >
                <Button
                  className="bg-gradient-to-r from-[#0A1F44] to-[#1E3A8A] text-white rounded-full px-6 py-2 hover:shadow-[0_0_20px_rgba(30,58,138,0.5)] transition-all duration-300"
                  onClick={() => setIsLoginOpen(true)}
                >
                  Login
                </Button>
              </motion.div>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden relative z-[10000]"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="text-[#0A1F44]" size={28} />
              ) : (
                <Menu className={isScrolled ? 'text-[#0A1F44]' : 'text-white'} size={28} />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu - Only shows when open */}
      {isMobileMenuOpen && (
        <div className="lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 z-[9998]"
            onClick={() => setIsMobileMenuOpen(false)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              width: '100vw',
              height: '100vh'
            }}
          />

          {/* Sidebar from Right */}
          <div
            className="fixed top-0 right-0 bottom-0 bg-white shadow-2xl z-[9999] overflow-y-auto"
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: '280px',
              maxWidth: '85vw',
              height: '100vh',
              backgroundColor: '#ffffff',
              boxShadow: '-4px 0 15px rgba(0, 0, 0, 0.3)'
            }}
          >
            <div
              style={{
                paddingTop: '6rem',
                paddingLeft: '1.5rem',
                paddingRight: '1.5rem',
                paddingBottom: '2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem'
              }}
            >
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '1rem 1.25rem',
                    fontSize: '1rem',
                    fontWeight: 500,
                    color: '#0A1F44',
                    backgroundColor: 'transparent',
                    border: 'none',
                    borderRadius: '0.5rem',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#f3f4f6'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => {
                  setIsLoginOpen(true);
                  setIsMobileMenuOpen(false);
                }}
                style={{
                  width: '100%',
                  marginTop: '1rem',
                  padding: '0.875rem 1.5rem',
                  fontSize: '1rem',
                  fontWeight: 500,
                  color: 'white',
                  background: 'linear-gradient(to right, #0A1F44, #1E3A8A)',
                  border: 'none',
                  borderRadius: '9999px',
                  cursor: 'pointer',
                  textAlign: 'center',
                  transition: 'opacity 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.opacity = '0.9'}
                onMouseLeave={(e) => e.target.style.opacity = '1'}
              >
                Login
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Login Modal - don't show modal when already on /login route */}
      <Login isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </>
  );
}