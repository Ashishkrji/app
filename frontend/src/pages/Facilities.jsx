import React from 'react';

const Facilities = () => {
  const facilities = [
    {
      title: "Modern Science Labs",
      description: "Fully equipped Physics, Chemistry, and Biology laboratories for practical learning.",
      image: "https://images.unsplash.com/photo-1705727210721-961cc64a6895?q=80&w=1000&auto=format&fit=crop"
    },
    {
      title: "Library",
      description: "A vast collection of books, journals, and digital resources to encourage reading habits.",
      image: "https://images.unsplash.com/photo-1540151812223-c30b3fab58e6?q=80&w=1000&auto=format&fit=crop"
    },
    {
      title: "Playground & Sports",
      description: "Spacious playground and courts for cricket, football, volleyball, and more.",
      image: "https://images.unsplash.com/photo-1566938089211-5821c49b3548?q=80&w=1000&auto=format&fit=crop"
    },
    {
      title: "Computer Lab",
      description: "High-tech computer lab with internet access to keep students digitally proficient.",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1000&auto=format&fit=crop" // Placeholder for computer lab
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Header */}
      <section className="bg-accent text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Facilities</h1>
          <p className="text-xl text-green-100 max-w-2xl mx-auto">
            World-class infrastructure designed to support every aspect of your child's growth.
          </p>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {facilities.map((facility, idx) => (
              <div key={idx} className="group rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all">
                <div className="h-64 overflow-hidden relative">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                  <img 
                    src={facility.image} 
                    alt={facility.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{facility.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-lg">{facility.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Features List */}
      <section className="py-16 bg-gray-50">
         <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">More Campus Amenities</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {['Safe Transportation', 'Medical Room', 'RO Water Plant', 'CCTV Surveillance', 'Power Backup', 'Activity Rooms', 'Auditorium', 'Cafeteria'].map((item, i) => (
                <div key={i} className="bg-white p-4 rounded-lg shadow-sm text-center font-medium text-gray-700 border border-gray-100">
                  {item}
                </div>
              ))}
            </div>
         </div>
      </section>
    </div>
  );
};

export default Facilities;
