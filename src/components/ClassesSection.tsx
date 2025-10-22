import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Calculator, CheckCircle, Sparkles, Clock, Users } from 'lucide-react';

export default function ClassesSection() {
  const classes = [
    {
      icon: BookOpen,
      title: 'Classes 5-7',
      badge: 'All Core Subjects',
      description: 'Mathematics, Science, English, Social Studies and other core subjects',
      features: ['Concept building', 'Interactive learning', 'Regular assessments'],
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-500/10 to-pink-500/10'
    },
    {
      icon: Calculator,
      title: 'Classes 8-12',
      badge: 'Mathematics Only',
      description: 'Specialized mathematics coaching for higher grades',
      features: ['Advanced problem solving', 'Board exam preparation', 'Competitive exam focus'],
      gradient: 'from-cyan-500 to-blue-500',
      bgGradient: 'from-cyan-500/10 to-blue-500/10'
    }
  ];

  const whyChoose = [
    {
      icon: Clock,
      title: 'Quick Response',
      description: 'Usually respond within 2 hours',
      gradient: 'from-green-400 to-green-600'
    },
    {
      icon: Users,
      title: 'Free Consultation',
      description: "Discuss your child's needs at no cost",
      gradient: 'from-purple-400 to-purple-600'
    }
  ];

  return (
    <section id="classes" className="py-20 relative">
      {/* Section Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 to-slate-800/50"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 backdrop-blur-sm border border-purple-500/20 rounded-full px-6 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-purple-300 text-sm font-medium">Academic Programs</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent mb-4">
            Classes Offered
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-4">
            Comprehensive tuition programs designed to meet the specific needs of each grade level
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 mx-auto rounded-full"></div>
        </div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {classes.map((classItem, index) => (
            <Card key={index} className="group bg-slate-800/40 backdrop-blur-xl border border-purple-500/20 shadow-2xl hover:shadow-purple-500/25 transition-all duration-500 hover:scale-105 hover:border-purple-400/40 rounded-2xl overflow-hidden">
              <CardHeader className="text-center pb-4 relative">
                {/* Card Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${classItem.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 bg-gradient-to-r ${classItem.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:animate-pulse shadow-lg`}>
                    <classItem.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl text-white group-hover:text-purple-200 transition-colors duration-300">
                    {classItem.title}
                  </CardTitle>
                  <Badge className={`mx-auto mt-2 bg-gradient-to-r ${classItem.gradient} border-0 text-white shadow-lg`}>
                    {classItem.badge}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="relative">
                <div className="relative z-10">
                  <p className="text-gray-300 mb-6 text-center group-hover:text-gray-200 transition-colors duration-300">
                    {classItem.description}
                  </p>
                  <div className="space-y-3">
                    {classItem.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-gray-300 group-hover:text-gray-200 transition-colors duration-300">
                        <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Why Choose Me Section */}
        <div className="bg-gradient-to-r from-slate-800/60 to-slate-700/60 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-8 shadow-2xl">
          <h3 className="text-2xl md:text-3xl font-bold text-center text-white mb-8">
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Why Choose Me?
            </span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {whyChoose.map((item, index) => (
              <div key={index} className="group">
                <div className="bg-slate-800/60 backdrop-blur-xl border border-purple-500/20 rounded-xl p-6 shadow-xl hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105 text-center">
                  <div className={`w-12 h-12 bg-gradient-to-r ${item.gradient} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:animate-pulse`}>
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-white mb-2 group-hover:text-purple-200 transition-colors duration-300">
                    {item.title}
                  </h4>
                  <p className="text-gray-300 text-sm group-hover:text-gray-200 transition-colors duration-300">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-purple-500/10 to-cyan-500/10 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-8 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-4">
              Ready to Start Your Learning Journey?
            </h3>
            <p className="text-gray-300 mb-6">
              Each student is unique, and so is my approach. Let's discuss how I can help you achieve your academic goals.
            </p>
            <div className="inline-flex items-center bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-sm border border-orange-400/30 rounded-full px-6 py-3 text-orange-300 font-semibold">
              🇮🇳 Hindi Medium Teaching
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}