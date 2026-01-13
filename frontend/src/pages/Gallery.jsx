import React, { useState } from 'react';
import { X } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    { src: "https://images.unsplash.com/photo-1524069290683-0457abfe42c3?q=80&w=1000&auto=format&fit=crop", category: "Campus" },
    { src: "https://images.unsplash.com/photo-1705727210721-961cc64a6895?q=80&w=1000&auto=format&fit=crop", category: "Facilities" },
    { src: "https://images.unsplash.com/photo-1540151812223-c30b3fab58e6?q=80&w=1000&auto=format&fit=crop", category: "Library" },
    { src: "https://images.unsplash.com/photo-1566938089211-5821c49b3548?q=80&w=1000&auto=format&fit=crop", category: "Sports" },
    { src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1000&auto=format&fit=crop", category: "Academics" },
    { src: "https://images.unsplash.com/photo-1577896337318-2838d1cd31f6?q=80&w=1000&auto=format&fit=crop", category: "Events" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <section className="bg-gray-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Photo Gallery</h1>
          <p className="text-xl text-gray-300">Capturing moments of joy, learning, and success.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((img, idx) => (
              <div 
                key={idx} 
                className="group relative cursor-pointer overflow-hidden rounded-xl aspect-[4/3]"
                onClick={() => setSelectedImage(img)}
              >
                <img 
                  src={img.src} 
                  alt={img.category} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white font-bold text-lg border border-white px-4 py-2 rounded-full backdrop-blur-sm">View Full</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white translate-y-full group-hover:translate-y-0 transition-transform">
                  <p className="font-semibold">{img.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <button 
            className="absolute top-4 right-4 text-white hover:text-gray-300 p-2"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>
          <img 
            src={selectedImage.src} 
            alt={selectedImage.category} 
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
          />
        </div>
      )}
    </div>
  );
};

export default Gallery;
