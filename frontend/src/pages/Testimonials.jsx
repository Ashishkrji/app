import React from 'react';
import { Star, Quote } from 'lucide-react';
import { schoolData } from '../lib/data';

const Testimonials = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Header */}
      <section className="bg-secondary text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Parent Testimonials</h1>
          <p className="text-xl text-orange-100 max-w-2xl mx-auto">
            Don't just take our word for it. Hear what our community has to say.
          </p>
        </div>
      </section>

      {/* Featured Review */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
           <div className="max-w-4xl mx-auto bg-blue-50 rounded-3xl p-8 md:p-12 relative">
             <Quote className="absolute top-8 left-8 text-blue-200 w-16 h-16 -z-10" />
             <div className="text-center">
               <div className="flex justify-center gap-1 mb-6">
                 {[1,2,3,4,5].map((s) => <Star key={s} className="fill-secondary text-secondary" size={24} />)}
               </div>
               <p className="text-2xl md:text-3xl font-serif text-gray-800 italic mb-8">
                 "Best school for your children's. The teachers are very supportive and the environment is excellent for learning."
               </p>
               <div>
                 <h4 className="font-bold text-xl text-primary">Om Singh</h4>
                 <p className="text-gray-500">Parent, Class 8 Student</p>
               </div>
             </div>
           </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {schoolData.testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col h-full">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="fill-secondary text-secondary w-4 h-4" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic flex-grow">"{testimonial.content}"</p>
                <div className="mt-auto pt-6 border-t border-gray-100">
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <div className="flex justify-between items-center mt-1">
                    <p className="text-sm text-primary">{testimonial.role}</p>
                    <p className="text-xs text-gray-400">{testimonial.date}</p>
                  </div>
                </div>
              </div>
            ))}
            {/* Adding more placeholders to fill the grid if needed */}
             <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col h-full items-center justify-center text-center">
                <h3 className="text-xl font-bold mb-2">Have a story to share?</h3>
                <p className="text-gray-600 mb-6">We'd love to hear about your experience at International Public School.</p>
                <a href="https://g.page/r/placeholder" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">
                  Write a Review on Google
                </a>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
