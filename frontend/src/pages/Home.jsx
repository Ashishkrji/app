import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, UserCheck, Building2, Heart, ShieldCheck, Trophy, Sprout, Calendar, Users, BookOpen } from 'lucide-react';
import { Button } from '../components/ui/button';
import { schoolData } from '../lib/data';

const iconMap = {
  UserCheck, Building2, Heart, ShieldCheck, Trophy, Sprout
};

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center text-white overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0" 
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1524069290683-0457abfe42c3?q=80&w=2070&auto=format&fit=crop")' }}
        ></div>
        <div className="absolute inset-0 bg-blue-900/70 z-10"></div>
        
        <div className="container relative z-20 px-4 text-center animate-in fade-in zoom-in duration-700">
          <span className="inline-block py-1 px-3 rounded-full bg-accent/20 border border-accent text-accent-foreground text-sm font-semibold mb-6 backdrop-blur-sm">
            Admissions Open for 2025-26
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Nurturing Tomorrow's <br/>
            <span className="text-secondary">Leaders Today</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
            Where Academic Excellence Meets Character Development in Bagaha. Providing a safe, nurturing environment for your child's holistic growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/admissions">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white font-bold px-8 py-6 text-lg w-full sm:w-auto">
                Schedule a School Tour
              </Button>
            </Link>
            <Link to="/academics">
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/40 backdrop-blur-sm font-bold px-8 py-6 text-lg w-full sm:w-auto">
                Download Brochure
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-white relative z-20 -mt-10 container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 bg-white rounded-xl shadow-xl p-8 border border-gray-100">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">{schoolData.stats.years}+</div>
            <div className="text-gray-600 font-medium">Years of Excellence</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-secondary mb-2">{schoolData.stats.students}+</div>
            <div className="text-gray-600 font-medium">Happy Students</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-accent mb-2">{schoolData.stats.teachers}+</div>
            <div className="text-gray-600 font-medium">Qualified Teachers</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">{schoolData.stats.successRate}%</div>
            <div className="text-gray-600 font-medium">Success Rate</div>
          </div>
        </div>
      </section>

      {/* Welcome Message */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=2070&auto=format&fit=crop" 
                alt="Principal" 
                className="rounded-lg shadow-2xl w-full h-[400px] object-cover"
              />
            </div>
            <div className="md:w-1/2">
              <h2 className="text-sm font-bold text-secondary uppercase tracking-wider mb-2">Welcome to International Public School</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">A Message from the Principal</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                "Welcome to International Public School, where we believe that every child is unique and has the potential to achieve greatness. Our mission is to provide a nurturing environment that fosters intellectual curiosity, moral values, and social responsibility."
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We are committed to academic excellence while ensuring that our students develop into well-rounded individuals ready to face the challenges of the future. Join us in this journey of learning and growth.
              </p>
              <div className="flex items-center gap-4">
                <div>
                  <p className="font-bold text-lg text-primary">Dr. Sharma</p>
                  <p className="text-sm text-gray-500">Principal</p>
                </div>
                <img src="https://upload.wikimedia.org/wikipedia/commons/c/ca/1x1.png" alt="Signature" className="h-12 opacity-50" /> {/* Placeholder signature */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose International Public School?</h2>
            <p className="text-gray-600">We provide a comprehensive educational experience that goes beyond textbooks.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {schoolData.features.map((feature, index) => {
              const Icon = iconMap[feature.icon] || Trophy;
              return (
                <div key={index} className="bg-gray-50 p-8 rounded-xl border border-gray-100 hover:shadow-lg transition-all hover:-translate-y-1 group">
                  <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Academic Programs</h2>
              <p className="text-slate-400 max-w-xl">Tailored curriculum for every stage of your child's development.</p>
            </div>
            <Link to="/academics" className="hidden md:flex items-center gap-2 text-secondary hover:text-white transition-colors">
              View All Programs <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {['Pre-Primary', 'Primary', 'Middle School', 'High School'].map((program, idx) => (
              <div key={idx} className="bg-slate-800 rounded-lg overflow-hidden group hover:ring-2 hover:ring-secondary transition-all">
                <div className="h-48 bg-slate-700 relative overflow-hidden">
                  <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors z-10"></div>
                  {/* Placeholder for program images */}
                   <div className="w-full h-full flex items-center justify-center text-slate-600">
                     <BookOpen size={48} />
                   </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{program}</h3>
                  <p className="text-slate-400 text-sm mb-4">Comprehensive curriculum focusing on foundational skills and holistic growth.</p>
                  <Link to="/academics" className="text-secondary text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    Learn More <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
             <Link to="/academics" className="inline-flex items-center gap-2 text-secondary hover:text-white transition-colors">
              View All Programs <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to Give Your Child the Best Start?</h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Admissions are open for the upcoming academic year. Schedule a visit today to experience our campus.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Link to="/contact">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100 font-bold px-8 py-6 text-lg w-full sm:w-auto">
                Contact Us Now
              </Button>
            </Link>
            <Link to="/admissions">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-bold px-8 py-6 text-lg w-full sm:w-auto">
                Apply Online
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
