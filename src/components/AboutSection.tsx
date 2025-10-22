import { Card, CardContent } from '@/components/ui/card';
import { User, Target, BookOpen, Sparkles, Heart, Star } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentSlogan, setCurrentSlogan] = useState(0);

  const hindiSlogans = [
    "गुरु ब्रह्मा गुरु विष्णु है",
    "शिक्षक राष्ट्र के निर्माता हैं",
    "ज्ञान बांटने से बढ़ता है"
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

    const element = document.getElementById('about');
    if (element) observer.observe(element);

    const interval = setInterval(() => {
      setCurrentSlogan((prev) => (prev + 1) % hindiSlogans.length);
    }, 4000);

    return () => {
      if (element) observer.unobserve(element);
      clearInterval(interval);
    };
  }, []);

  const aboutCards = [
    {
      icon: User,
      title: "Hi, I'm Lokesh Bansal",
      description: "A passionate educator starting my journey in providing personalized home tuitions. I am committed to creating a supportive learning environment that helps students excel academically.",
      gradient: "from-purple-500 to-pink-500",
      bgGradient: "from-purple-500/10 to-pink-500/10",
      hindi: "शिक्षा मेरा जुनून है"
    },
    {
      icon: BookOpen,
      title: "My Approach",
      description: "I believe in building strong conceptual foundations rather than rote learning. My teaching methodology focuses on understanding core principles and applying them to solve problems effectively.",
      gradient: "from-cyan-500 to-blue-500",
      bgGradient: "from-cyan-500/10 to-blue-500/10",
      hindi: "समझ से सीखना"
    },
    {
      icon: Target,
      title: "My Goal",
      description: "My goal is to help every student build confidence and achieve their academic potential through personalized attention and innovative teaching methods.",
      gradient: "from-green-500 to-teal-500",
      bgGradient: "from-green-500/10 to-teal-500/10",
      hindi: "सफलता का लक्ष्य"
    }
  ];

  return (
    <section id="about" className="py-20 relative">
      {/* Section Background with Parallax Effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 to-slate-800/50"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full opacity-30 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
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
            <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-sm border border-orange-400/30 rounded-full px-8 py-3 animate-pulse">
              <Heart className="w-5 h-5 text-orange-400 animate-bounce" />
              <span className="text-orange-300 text-lg font-bold">
                {hindiSlogans[currentSlogan]}
              </span>
            </div>
          </div>

          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 backdrop-blur-sm border border-purple-500/20 rounded-full px-6 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-purple-400 animate-spin" />
            <span className="text-purple-300 text-sm font-medium">Get to Know Me</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent mb-4 animate-pulse">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 mx-auto rounded-full animate-pulse"></div>
        </div>

        {/* About Cards with Staggered Animation */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {aboutCards.map((card, index) => (
            <Card key={index} className={`group bg-slate-800/40 backdrop-blur-xl border border-purple-500/20 shadow-2xl hover:shadow-purple-500/25 transition-all duration-700 hover:scale-105 hover:border-purple-400/40 rounded-2xl overflow-hidden ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${index * 200}ms` }}>
              <CardContent className="p-8 text-center relative">
                {/* Card Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${card.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
                
                {/* Floating Stars */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  {[...Array(8)].map((_, i) => (
                    <Star
                      key={i}
                      className="absolute w-3 h-3 text-yellow-400 animate-ping"
                      style={{
                        left: `${10 + Math.random() * 80}%`,
                        top: `${10 + Math.random() * 80}%`,
                        animationDelay: `${Math.random() * 2}s`
                      }}
                    />
                  ))}
                </div>
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 bg-gradient-to-r ${card.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:animate-spin shadow-lg transition-transform duration-700`}>
                    <card.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-purple-200 transition-colors duration-500">
                    {card.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-500 mb-4">
                    {card.description}
                  </p>
                  
                  {/* Hindi Text Animation */}
                  <div className="opacity-0 group-hover:opacity-100 transition-all duration-700 transform translate-y-2 group-hover:translate-y-0">
                    <div className="inline-flex items-center bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-sm border border-orange-400/30 rounded-full px-4 py-2">
                      <span className="text-orange-300 text-sm font-semibold animate-pulse">
                        {card.hindi}
                      </span>
                    </div>
                  </div>
                  
                  {index === 0 && (
                    <div className="mt-4">
                      <span className="inline-flex items-center bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-sm border border-orange-400/30 rounded-full px-4 py-2 text-orange-300 text-sm font-semibold animate-bounce">
                        🇮🇳 Hindi Medium Only
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info Section with Enhanced Animation */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-gradient-to-r from-slate-800/60 to-slate-700/60 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-8 shadow-2xl relative overflow-hidden group">
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            
            {/* Floating Elements */}
            <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700">
              {[...Array(10)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full animate-bounce opacity-30"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`
                  }}
                />
              ))}
            </div>
            
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:animate-pulse">
                Why Choose a Fresh Perspective?
              </h3>
              <p className="text-gray-300 max-w-3xl mx-auto leading-relaxed group-hover:text-gray-200 transition-colors duration-500">
                Starting fresh means bringing new energy, modern teaching methods, and a genuine passion for education. 
                I'm dedicated to understanding each student's unique learning style and adapting my approach accordingly.
              </p>
              
              {/* Hindi Quote */}
              <div className="mt-6 opacity-0 group-hover:opacity-100 transition-all duration-700 transform translate-y-2 group-hover:translate-y-0">
                <div className="inline-flex items-center bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-sm border border-orange-400/30 rounded-full px-6 py-3">
                  <Sparkles className="w-4 h-4 text-orange-400 mr-2 animate-spin" />
                  <span className="text-orange-300 font-semibold">
                    "नवीन सोच से नई सफलता"
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}