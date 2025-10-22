import { Button } from '@/components/ui/button';
import { GraduationCap, Users, Target, Sparkles, BookOpen, Brain, Star } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentSlogan, setCurrentSlogan] = useState(0);

  const hindiSlogans = [
    "शिक्षा ही सफलता की कुंजी है",
    "ज्ञान ही शक्ति है", 
    "विद्या धन है",
    "शिक्षा से ही उन्नति संभव है",
    "ज्ञान का प्रकाश फैलाएं"
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentSlogan((prev) => (prev + 1) % hindiSlogans.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Enhanced Animated Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:50px_50px] animate-pulse"></div>
      
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full opacity-20 animate-bounce`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* Floating Elements with Enhanced Animation */}
          <div className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-r from-purple-400/20 to-cyan-400/20 rounded-full blur-xl animate-bounce delay-1000 hidden lg:block">
            <div className="w-full h-full flex items-center justify-center">
              <Star className="w-8 h-8 text-purple-400 animate-spin" />
            </div>
          </div>
          <div className="absolute top-20 right-20 w-16 h-16 bg-gradient-to-r from-cyan-400/20 to-purple-400/20 rounded-full blur-xl animate-bounce delay-2000 hidden lg:block">
            <div className="w-full h-full flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-cyan-400 animate-pulse" />
            </div>
          </div>
          
          {/* Animated Hindi Slogan */}
          <div className={`mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-sm border border-orange-400/30 rounded-full px-8 py-3 mb-6 animate-pulse">
              <div className="w-6 h-6 bg-gradient-to-r from-orange-400 to-red-400 rounded-full flex items-center justify-center animate-spin">
                <Sparkles className="w-3 h-3 text-white" />
              </div>
              <span className="text-orange-300 text-lg font-bold animate-pulse">
                {hindiSlogans[currentSlogan]}
              </span>
            </div>
          </div>

          {/* Main Heading with Enhanced Animation */}
          <div className={`mb-8 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 backdrop-blur-sm border border-purple-500/20 rounded-full px-6 py-2 mb-6 animate-bounce">
              <Sparkles className="w-4 h-4 text-purple-400 animate-spin" />
              <span className="text-purple-300 text-sm font-medium">Future of Education</span>
            </div>
            
            <h1 className="text-4xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="block bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent animate-pulse">
                Lokesh Bansal
              </span>
              <span className="block bg-gradient-to-r from-purple-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent animate-pulse delay-500">
                Tuition Classes
              </span>
            </h1>
          </div>
          
          {/* Three Lines for Mobile Users with Staggered Animation */}
          <div className={`mb-8 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <p className="text-xl md:text-3xl text-gray-200 mb-2 font-light animate-fade-in">
              🚀 Personalized Home Tuitions for Classes 5 to 12
            </p>
            <p className="text-lg md:text-xl text-purple-300 mb-2 animate-fade-in delay-200">
              💡 Building Strong Concepts • Boosting Confidence • Academic Excellence
            </p>
            <p className="text-lg md:text-xl text-cyan-300 font-semibold mb-8 animate-fade-in delay-400">
              🇮🇳 Hindi Medium Teaching Only
            </p>
          </div>

          {/* CTA Buttons with Enhanced Hover Effects */}
          <div className={`flex flex-col sm:flex-row gap-4 justify-center mb-16 transition-all duration-1000 delay-900 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <Button 
              size="lg" 
              className="group bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white border-0 shadow-2xl hover:shadow-purple-500/25 transition-all duration-500 hover:scale-110 text-lg px-8 py-4 rounded-2xl backdrop-blur-sm relative overflow-hidden"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
              <BookOpen className="w-5 h-5 mr-2 group-hover:animate-bounce" />
              Book a Demo Class
            </Button>
            <Button 
              size="lg" 
              className="group bg-gradient-to-r from-green-400/20 to-green-600/20 hover:from-green-400/30 hover:to-green-600/30 text-green-300 border border-green-400/30 backdrop-blur-sm shadow-2xl hover:shadow-green-500/25 transition-all duration-500 hover:scale-110 text-lg px-8 py-4 rounded-2xl relative overflow-hidden"
              onClick={() => window.open('https://wa.me/916395778549', '_blank')}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <svg className="w-5 h-5 mr-2 group-hover:animate-bounce" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
              </svg>
              WhatsApp Now
            </Button>
          </div>

          {/* Enhanced Futuristic Stats Cards */}
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto transition-all duration-1000 delay-1200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {[
              { icon: Brain, title: 'Fresh', subtitle: 'Start & Passion', gradient: 'from-purple-500 to-pink-500', hindi: 'नया जोश' },
              { icon: Target, title: '100%', subtitle: 'Dedication', gradient: 'from-cyan-500 to-blue-500', hindi: 'पूर्ण समर्पण' },
              { icon: Users, title: 'Personal', subtitle: 'Attention', gradient: 'from-green-500 to-teal-500', hindi: 'व्यक्तिगत ध्यान' }
            ].map((stat, index) => (
              <div key={index} className="group">
                <div className="bg-slate-800/40 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-6 shadow-2xl hover:shadow-purple-500/25 transition-all duration-500 hover:scale-110 hover:border-purple-400/40 relative overflow-hidden">
                  {/* Animated Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="relative z-10">
                    <div className={`w-12 h-12 bg-gradient-to-r ${stat.gradient} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:animate-spin transition-transform duration-500`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className={`text-2xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-1 group-hover:animate-pulse`}>
                      {stat.title}
                    </div>
                    <div className="text-gray-300 text-sm mb-2">{stat.subtitle}</div>
                    <div className="text-orange-300 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {stat.hindi}
                    </div>
                  </div>
                  
                  {/* Floating particles inside cards */}
                  <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-1 h-1 bg-white rounded-full animate-ping"
                        style={{
                          left: `${20 + Math.random() * 60}%`,
                          top: `${20 + Math.random() * 60}%`,
                          animationDelay: `${Math.random() * 2}s`
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}