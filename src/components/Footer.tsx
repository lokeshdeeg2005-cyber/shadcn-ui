import { Phone, Mail, MapPin, Heart, Sparkles, GraduationCap } from 'lucide-react';

export default function Footer() {
  const services = [
    'Mathematics Tuition (Classes 5-12)',
    'Science & Other Subjects (Classes 5-7)',
    'Home Tuition Services',
    'Exam Preparation',
    'Concept Building Sessions',
    '🇮🇳 Hindi Medium Only'
  ];

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Classes', href: '#classes' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <footer className="relative py-16 overflow-hidden">
      {/* Footer Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900 to-slate-800"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-xl flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-purple-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Lokesh Bansal Tuition Classes
              </h3>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Dedicated to providing quality education and personalized attention to help students achieve their academic goals with fresh perspective and enthusiasm. Building the future, one student at a time.
            </p>
            <div className="flex items-center space-x-2 bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-sm border border-orange-400/30 rounded-full px-4 py-2 w-fit">
              <Sparkles className="w-4 h-4 text-orange-400" />
              <span className="text-orange-300 text-sm font-medium">Fresh Start & Passion</span>
            </div>
          </div>

          {/* Quick Contact */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 flex items-center">
              <Phone className="w-5 h-5 mr-2 text-purple-400" />
              Quick Contact
            </h3>
            <div className="space-y-4">
              <div className="group">
                <div className="flex items-center p-3 rounded-xl bg-slate-800/40 backdrop-blur-sm border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
                  <Phone className="w-4 h-4 mr-3 text-blue-400" />
                  <a 
                    href="tel:+916395778549" 
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    +91 6395778549
                  </a>
                </div>
              </div>
              <div className="group">
                <div className="flex items-center p-3 rounded-xl bg-slate-800/40 backdrop-blur-sm border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
                  <Mail className="w-4 h-4 mr-3 text-green-400" />
                  <a 
                    href="mailto:lokeshdeeg2005@gmail.com" 
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    lokeshdeeg2005@gmail.com
                  </a>
                </div>
              </div>
              <div className="group">
                <div className="flex items-center p-3 rounded-xl bg-slate-800/40 backdrop-blur-sm border border-purple-500/20">
                  <MapPin className="w-4 h-4 mr-3 text-purple-400" />
                  <span className="text-gray-300 text-sm">
                    Dariba Mohalla, Deeg 321203
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 flex items-center">
              <GraduationCap className="w-5 h-5 mr-2 text-cyan-400" />
              Services
            </h3>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index} className="text-gray-300 text-sm flex items-start">
                  <div className="w-1.5 h-1.5 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © 2025 Lokesh Bansal Tuition Classes. All Rights Reserved.
              </p>
              <p className="text-gray-400 text-sm mt-1 flex items-center justify-center md:justify-start">
                Made with 
                <Heart className="w-4 h-4 mx-1 text-red-500 animate-pulse" />
                for Education
              </p>
            </div>
            
            {/* Quick Links */}
            <div className="flex space-x-6">
              {quickLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={() => document.getElementById(link.href.substring(1))?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-purple-400 text-sm transition-colors duration-300"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Footer Element */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-slate-800/60 to-slate-700/60 backdrop-blur-xl border border-purple-500/20 rounded-full px-6 py-3">
            <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
            <span className="text-purple-300 text-sm font-medium">Shaping Tomorrow's Leaders Today</span>
          </div>
        </div>
      </div>
    </footer>
  );
}