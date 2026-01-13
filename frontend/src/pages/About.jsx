import React from 'react';
import { Award, Compass, Heart, Users, CheckCircle } from 'lucide-react';

const About = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Header */}
      <section className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Our School</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            A legacy of excellence in education, character building, and holistic development since 2010.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="bg-blue-50 p-8 rounded-2xl border border-blue-100">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                <Compass size={32} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                To be the leading educational institution in West Champaran, recognized for academic excellence and character development. We aim to nurture global citizens who are rooted in their values.
              </p>
            </div>
            <div className="bg-orange-50 p-8 rounded-2xl border border-orange-100">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center text-secondary mb-6">
                <Award size={32} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                To provide quality education that develops intellectual curiosity, moral values, and social responsibility. We strive to create a learning environment where every child feels valued and inspired to excel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto">
            <div className="md:w-1/3">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000&auto=format&fit=crop" 
                alt="Principal" 
                className="rounded-xl shadow-lg w-full aspect-[3/4] object-cover"
              />
            </div>
            <div className="md:w-2/3">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Leadership Message</h2>
              <h3 className="text-xl text-primary font-semibold mb-6">Mr. Rajesh Sharma, Principal</h3>
              <div className="prose prose-lg text-gray-600">
                <p className="mb-4">
                  "Education is not just about filling a bucket, but lighting a fire. At International Public School, we believe in igniting the passion for learning in every child."
                </p>
                <p className="mb-4">
                  Our dedicated team of educators works tirelessly to ensure that our students not only achieve academic success but also grow into compassionate, responsible, and confident individuals. We are committed to providing a safe and stimulating environment where innovation and tradition blend seamlessly.
                </p>
                <p>
                  I invite you to join our community and experience the difference of true holistic education.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Our Core Values</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { title: 'Excellence', icon: Award },
              { title: 'Integrity', icon: CheckCircle },
              { title: 'Compassion', icon: Heart },
              { title: 'Respect', icon: Users },
            ].map((value, idx) => (
              <div key={idx} className="p-6 rounded-xl bg-white shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-primary mx-auto mb-4">
                  <value.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{value.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
