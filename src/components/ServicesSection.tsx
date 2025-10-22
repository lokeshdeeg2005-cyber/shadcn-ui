import { Card, CardContent } from '@/components/ui/card';
import { Brain, UserCheck, Target, Award, Clock, Home, Sparkles, Zap, BookOpen } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ServicesSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentSlogan, setCurrentSlogan] = useState(0);

  const hindiSlogans = [
    "सेवा ही धर्म है",
    "गुणवत्ता हमारा वादा है",
    "शिक्षा में नवाचार"
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.querySelector('#services');
    if (element) observer.observe(element);

    const interval = setInterval(() => {
      setCurrentSlogan((prev) => (prev + 1) % hindiSlogans.length);
    }, 3500);

    return () => {
      if (element) observer.unobserve(element);
      clearInterval(interval);
    };
  }, []);

  const services = [
    {
      icon: Brain,
      title: 'Conceptual Learning',
      description: 'Focus on understanding fundamentals rather than memorization',
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-500/10 to-pink-500/10',
      hindi: 'अवधारणा आधारित शिक्षा'
    },
    {
      icon: UserCheck,
      title: 'Personal Attention',
      description: "One-on-one sessions tailored to each student's learning pace",
      gradient: 'from-cyan-500 to-blue-500',
      bgGradient: 'from-cyan-500/10 to-blue-500/10',
      hindi: 'व्यक्तिगत ध्यान'
    },
    {
      icon: Target,
      title: 'Goal-Oriented',
      description: 'Strategic planning to achieve specific academic targets',
      gradient: 'from-green-500 to-teal-500',
      bgGradient: 'from-green-500/10 to-teal-500/10',
      hindi: 'लक्ष्य केंद्रित'
    },
    {
      icon: Award,
      title: 'Quality Focus',
      description: 'Committed to delivering excellence and building student success',
      gradient: 'from-orange-500 to-red-500',
      bgGradient: 'from-orange-500/10 to-red-500/10',
      hindi: 'गुणवत्ता प्राथमिकता'
    }
  ];

  const features = [
    {
      icon: UserCheck,
      title: 'One-on-One Sessions',
      description: 'Personalized attention for maximum learning efficiency',
      gradient: 'from-purple-400 to-purple-600',
      hindi: 'एक-से-एक सत्र'
    },
    {
      icon: Clock,
      title: 'Flexible Timings',
      description: 'Schedule classes according to your convenience',
      gradient: 'from-cyan-400 to-cyan-600',
      hindi: 'लचीला समय'
    },
    {
      icon: Home,
      title: 'Home Tuitions Only',
      description: 'Comfortable learning environment at your home',
      gradient: 'from-green-400 to-green-600',
      hindi: 'घर पर शिक्षा'
    }
  ];

  return (
    <section id="services" className="py-20 relative">
      {/* Section Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-800/50 to-slate-900/50"></div>
      
      {/* Animated Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full opacity-20 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with Animation */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Animated Hindi Slogan */}
          <div className="mb-6">
            <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-sm border border-orange-400/30 rounded-full px-8 py-3 animate-bounce">
              <Zap className="w-5 h-5 text-orange-400 animate-pulse" />
              <span className="text-orange-300 text-lg font-bold">
                {hindiSlogans[currentSlogan]}
              </span>
            </div>
          </div>

          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 backdrop-blur-sm border border-purple-500/20 rounded-full px-6 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-purple-400 animate-spin" />
            <span className="text-purple-300 text-sm font-medium">What I Offer</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent mb-4 animate-pulse">
            My Services
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 mx-auto rounded-full animate-pulse"></div>
        </div>

        {/* Services Grid with Staggered Animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {services.map((service, index) => (
            <Card key={index} className={`group bg-slate-800/40 backdrop-blur-xl border border-purple-500/20 shadow-2xl hover:shadow-purple-500/25 transition-all duration-700 hover:scale-110 hover:border-purple-400/40 rounded-2xl overflow-hidden ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${index * 150}ms` }}>
              <CardContent className="p-6 text-center relative">
                {/* Card Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
                
                {/* Floating Icons */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  {[...Array(6)].map((_, i) => (
                    <BookOpen
                      key={i}
                      className="absolute w-2 h-2 text-purple-400 animate-bounce opacity-30"
                      style={{
                        left: `${15 + Math.random() * 70}%`,
                        top: `${15 + Math.random() * 70}%`,
                        animationDelay: `${Math.random() * 2}s`
                      }}
                    />
                  ))}
                </div>
                
                <div className="relative z-10">
                  <div className={`w-14 h-14 bg-gradient-to-r ${service.gradient} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:animate-bounce shadow-lg transition-transform duration-700`}>
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-200 transition-colors duration-500">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed group-hover:text-gray-200 transition-colors duration-500 mb-3">
                    {service.description}
                  </p>
                  
                  {/* Hindi Translation */}
                  <div className="opacity-0 group-hover:opacity-100 transition-all duration-700 transform translate-y-2 group-hover:translate-y-0">
                    <div className="text-orange-300 text-xs font-semibold animate-pulse">
                      {service.hindi}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Features with Enhanced Animation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div key={index} className={`group transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${600 + index * 200}ms` }}>
              <div className="bg-slate-800/40 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-6 shadow-2xl hover:shadow-purple-500/25 transition-all duration-700 hover:scale-110 hover:border-purple-400/40 text-center relative overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                {/* Ripple Effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-400/10 to-cyan-400/10 animate-ping"></div>
                </div>
                
                <div className="relative z-10">
                  <div className={`w-12 h-12 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:animate-spin transition-transform duration-700`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-200 transition-colors duration-500">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 text-sm group-hover:text-gray-200 transition-colors duration-500 mb-3">
                    {feature.description}
                  </p>
                  
                  {/* Hindi Translation */}
                  <div className="opacity-0 group-hover:opacity-100 transition-all duration-700 transform translate-y-2 group-hover:translate-y-0">
                    <div className="text-orange-300 text-xs font-semibold animate-pulse">
                      {feature.hindi}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Important Note with Enhanced Animation */}
        <div className={`mt-16 transition-all duration-1000 delay-1200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Card className="bg-gradient-to-r from-slate-800/60 to-slate-700/60 backdrop-blur-xl border border-purple-500/20 shadow-2xl rounded-2xl overflow-hidden group">
            <CardContent className="p-8 text-center relative">
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-cyan-500/5 animate-pulse"></div>
              
              {/* Floating Sparkles */}
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                {[...Array(12)].map((_, i) => (
                  <Sparkles
                    key={i}
                    className="absolute w-3 h-3 text-yellow-400 animate-ping"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 3}s`
                    }}
                  />
                ))}
              </div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-bounce">
                  <Sparkles className="w-8 h-8 text-white animate-spin" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:animate-pulse">
                  Important Note
                </h3>
                <p className="text-gray-300 mb-4 leading-relaxed group-hover:text-gray-200 transition-colors duration-500">
                  Only home tuitions are currently available. For detailed pricing, timetable customization, and to discuss your specific learning needs, please contact me directly. Each program is tailored to the individual student's requirements.
                </p>
                <div className="inline-flex items-center bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-sm border border-orange-400/30 rounded-full px-6 py-3 text-orange-300 font-semibold animate-bounce">
                  🇮🇳 Teaching Medium: Hindi Only
                </div>
                
                {/* Hindi Quote */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-all duration-700 transform translate-y-2 group-hover:translate-y-0">
                  <div className="text-orange-300 text-sm font-semibold animate-pulse">
                    "घर घर शिक्षा, घर घर उन्नति"
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}