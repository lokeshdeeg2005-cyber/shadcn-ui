import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Phone, MessageCircle, Mail, MapPin, Sparkles, Clock, Shield, Zap, Heart } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ContactSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentSlogan, setCurrentSlogan] = useState(0);

  const hindiSlogans = [
    "संपर्क करें, सफलता पाएं",
    "आपका स्वागत है",
    "शिक्षा की शुरुआत यहीं से"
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

    const element = document.getElementById('contact');
    if (element) observer.observe(element);

    const interval = setInterval(() => {
      setCurrentSlogan((prev) => (prev + 1) % hindiSlogans.length);
    }, 3000);

    return () => {
      if (element) observer.unobserve(element);
      clearInterval(interval);
    };
  }, []);

  const contactMethods = [
    {
      icon: Phone,
      title: 'Phone',
      value: '+91 6395778549',
      description: 'Call for immediate assistance',
      action: () => window.open('tel:+916395778549'),
      buttonText: 'Call Now',
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-500/10 to-cyan-500/10',
      hindi: 'तुरंत कॉल करें'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      value: 'Quick Chat',
      description: 'Fast response guaranteed',
      action: () => window.open('https://wa.me/916395778549', '_blank'),
      buttonText: 'Chat Now',
      gradient: 'from-green-500 to-emerald-500',
      bgGradient: 'from-green-500/10 to-emerald-500/10',
      hindi: 'तुरंत चैट करें'
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'lokeshdeeg2005@gmail.com',
      description: 'Detailed inquiries welcome',
      action: () => window.open('mailto:lokeshdeeg2005@gmail.com'),
      buttonText: 'Send Email',
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-500/10 to-pink-500/10',
      hindi: 'ईमेल भेजें'
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Dariba Mohalla, Deeg 321203',
      description: 'Home tuition service area',
      action: () => {},
      buttonText: '',
      gradient: 'from-orange-500 to-red-500',
      bgGradient: 'from-orange-500/10 to-red-500/10',
      hindi: 'सेवा क्षेत्र'
    }
  ];

  const guarantees = [
    {
      icon: Clock,
      title: 'Quick Response',
      description: 'Usually respond within 2 hours',
      gradient: 'from-green-400 to-green-600',
      hindi: 'तुरंत जवाब'
    },
    {
      icon: Shield,
      title: 'Free Consultation',
      description: 'No cost initial discussion',
      gradient: 'from-purple-400 to-purple-600',
      hindi: 'मुफ्त सलाह'
    }
  ];

  return (
    <section id="contact" className="py-20 relative">
      {/* Section Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-800/50 to-slate-900/50"></div>
      
      {/* Animated Lightning Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <Zap
            key={i}
            className="absolute w-4 h-4 text-yellow-400 opacity-20 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${1 + Math.random() * 2}s`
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
              <Heart className="w-5 h-5 text-orange-400 animate-pulse" />
              <span className="text-orange-300 text-lg font-bold">
                {hindiSlogans[currentSlogan]}
              </span>
            </div>
          </div>

          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 backdrop-blur-sm border border-purple-500/20 rounded-full px-6 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-purple-400 animate-spin" />
            <span className="text-purple-300 text-sm font-medium">Get In Touch</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent mb-4 animate-pulse">
            Contact Me
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-4">
            Ready to start your child's academic journey? Get in touch for a free consultation
          </p>
          <div className="inline-flex items-center bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-sm border border-orange-400/30 rounded-full px-6 py-3 text-orange-300 font-semibold animate-pulse">
            🇮🇳 Hindi Medium Teaching
          </div>
        </div>

        {/* Contact Methods Grid with Staggered Animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactMethods.map((method, index) => (
            <Card key={index} className={`group bg-slate-800/40 backdrop-blur-xl border border-purple-500/20 shadow-2xl hover:shadow-purple-500/25 transition-all duration-700 hover:scale-110 hover:border-purple-400/40 rounded-2xl overflow-hidden ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${index * 150}ms` }}>
              <CardContent className="p-6 text-center relative">
                {/* Card Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${method.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
                
                {/* Floating Hearts */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  {[...Array(6)].map((_, i) => (
                    <Heart
                      key={i}
                      className="absolute w-2 h-2 text-pink-400 animate-bounce opacity-40"
                      style={{
                        left: `${20 + Math.random() * 60}%`,
                        top: `${20 + Math.random() * 60}%`,
                        animationDelay: `${Math.random() * 2}s`
                      }}
                    />
                  ))}
                </div>
                
                <div className="relative z-10">
                  <div className={`w-14 h-14 bg-gradient-to-r ${method.gradient} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:animate-bounce shadow-lg transition-transform duration-700`}>
                    <method.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-200 transition-colors duration-500">
                    {method.title}
                  </h3>
                  <p className="text-white font-medium mb-1 text-sm">
                    {method.value}
                  </p>
                  <p className="text-gray-300 text-xs mb-4 group-hover:text-gray-200 transition-colors duration-500">
                    {method.description}
                  </p>
                  
                  {/* Hindi Translation */}
                  <div className="opacity-0 group-hover:opacity-100 transition-all duration-700 transform translate-y-2 group-hover:translate-y-0 mb-4">
                    <div className="text-orange-300 text-xs font-semibold animate-pulse">
                      {method.hindi}
                    </div>
                  </div>
                  
                  {method.buttonText && (
                    <Button
                      onClick={method.action}
                      className={`w-full bg-gradient-to-r ${method.gradient} hover:opacity-90 border-0 text-white shadow-lg transition-all duration-500 hover:scale-105 relative overflow-hidden group/btn`}
                      size="sm"
                    >
                      <div className="absolute inset-0 bg-white/20 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                      <span className="relative z-10">{method.buttonText}</span>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Guarantees with Enhanced Animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {guarantees.map((guarantee, index) => (
            <div key={index} className={`group transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${600 + index * 200}ms` }}>
              <div className="bg-slate-800/40 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-6 shadow-2xl hover:shadow-purple-500/25 transition-all duration-700 hover:scale-110 text-center relative overflow-hidden">
                {/* Ripple Effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-400/10 to-cyan-400/10 animate-ping"></div>
                </div>
                
                <div className="relative z-10">
                  <div className={`w-12 h-12 bg-gradient-to-r ${guarantee.gradient} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:animate-spin transition-transform duration-700`}>
                    <guarantee.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-200 transition-colors duration-500">
                    {guarantee.title}
                  </h3>
                  <p className="text-gray-300 text-sm group-hover:text-gray-200 transition-colors duration-500 mb-3">
                    {guarantee.description}
                  </p>
                  
                  {/* Hindi Translation */}
                  <div className="opacity-0 group-hover:opacity-100 transition-all duration-700 transform translate-y-2 group-hover:translate-y-0">
                    <div className="text-orange-300 text-xs font-semibold animate-pulse">
                      {guarantee.hindi}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Demo Class CTA with Enhanced Animation */}
        <div className={`bg-gradient-to-r from-purple-600/80 to-cyan-600/80 backdrop-blur-xl border border-purple-400/30 rounded-2xl p-8 text-center text-white mb-16 shadow-2xl hover:shadow-purple-500/25 transition-all duration-700 relative overflow-hidden group ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '1000ms' }}>
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-pulse"></div>
          
          {/* Floating Sparkles */}
          <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700">
            {[...Array(15)].map((_, i) => (
              <Sparkles
                key={i}
                className="absolute w-3 h-3 text-yellow-300 animate-ping"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`
                }}
              />
            ))}
          </div>
          
          <div className="relative z-10">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-bounce">
              <Sparkles className="w-8 h-8 text-white animate-spin" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold mb-4 group-hover:animate-pulse">
              Book Your Demo Class
            </h3>
            <p className="text-lg mb-2 text-purple-100">
              Experience my teaching methodology with a free demo session
            </p>
            
            {/* Hindi Quote */}
            <p className="text-orange-200 font-semibold mb-6 animate-pulse">
              "पहले सीखें, फिर फैसला करें"
            </p>
            
            <Button
              size="lg"
              className="bg-white/20 hover:bg-white/30 text-white border border-white/30 backdrop-blur-sm shadow-2xl transition-all duration-500 hover:scale-110 px-8 py-3 rounded-xl relative overflow-hidden group/btn"
              onClick={() => window.open('https://wa.me/916395778549', '_blank')}
            >
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
              <MessageCircle className="w-5 h-5 mr-2 animate-bounce" />
              <span className="relative z-10">Book Free Demo</span>
            </Button>
          </div>
        </div>

        {/* Final CTA Section with Enhanced Animation */}
        <div className={`text-center transition-all duration-1000 delay-1200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-gradient-to-r from-slate-800/60 to-slate-700/60 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-8 shadow-2xl relative overflow-hidden group">
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-pulse"></div>
            
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent group-hover:animate-pulse">
                  Ready to Excel in Your Studies?
                </span>
              </h3>
              <p className="text-lg text-gray-300 mb-4">
                Join hundreds of successful students who have improved their grades with personalized tuition
              </p>
              
              {/* Hindi Motivational Quote */}
              <p className="text-orange-300 font-semibold mb-8 animate-pulse">
                "मेहनत का फल मीठा होता है"
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="group bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white border-0 shadow-2xl hover:shadow-green-500/25 transition-all duration-500 hover:scale-110 px-8 py-3 rounded-xl relative overflow-hidden"
                  onClick={() => window.open('https://wa.me/916395778549', '_blank')}
                >
                  <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <MessageCircle className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                  <span className="relative z-10">WhatsApp Now</span>
                </Button>
                <Button
                  size="lg"
                  className="group bg-gradient-to-r from-blue-500/20 to-cyan-500/20 hover:from-blue-500/30 hover:to-cyan-500/30 text-blue-300 border border-blue-400/30 backdrop-blur-sm shadow-2xl hover:shadow-blue-500/25 transition-all duration-500 hover:scale-110 px-8 py-3 rounded-xl relative overflow-hidden"
                  onClick={() => window.open('tel:+916395778549')}
                >
                  <div className="absolute inset-0 bg-blue-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <Phone className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                  <span className="relative z-10">Call Direct</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}