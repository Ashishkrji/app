import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { toast } from "sonner";
import axios from 'axios';
import { schoolData } from '../lib/data';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/contact`, formData);
      if (response.status === 200 || response.status === 201) {
        toast.success("Message sent successfully! We will get back to you soon.");
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      }
    } catch (error) {
       console.error("Submission error:", error);
       toast.error("Failed to send message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Header */}
      <section className="bg-slate-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Have questions? We're here to help. Reach out to us for any queries.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            
            {/* Contact Info */}
            <div className="space-y-8">
               <h2 className="text-3xl font-bold text-gray-900 mb-6">Get In Touch</h2>
               <div className="space-y-6">
                 <div className="flex items-start gap-4 p-6 bg-blue-50 rounded-xl border border-blue-100">
                   <div className="bg-white p-3 rounded-full text-primary shadow-sm">
                     <MapPin size={24} />
                   </div>
                   <div>
                     <h3 className="font-bold text-lg mb-1">Visit Us</h3>
                     <p className="text-gray-600">{schoolData.location}</p>
                     <p className="text-gray-500 text-sm mt-2">Landmark: Near Main Market</p>
                   </div>
                 </div>

                 <div className="flex items-start gap-4 p-6 bg-orange-50 rounded-xl border border-orange-100">
                   <div className="bg-white p-3 rounded-full text-secondary shadow-sm">
                     <Phone size={24} />
                   </div>
                   <div>
                     <h3 className="font-bold text-lg mb-1">Call Us</h3>
                     <p className="text-gray-600 mb-1">Main Office: {schoolData.phone}</p>
                     <p className="text-gray-500 text-sm">Mon - Sat: 8:00 AM - 4:00 PM</p>
                   </div>
                 </div>

                 <div className="flex items-start gap-4 p-6 bg-green-50 rounded-xl border border-green-100">
                   <div className="bg-white p-3 rounded-full text-accent shadow-sm">
                     <Mail size={24} />
                   </div>
                   <div>
                     <h3 className="font-bold text-lg mb-1">Email Us</h3>
                     <p className="text-gray-600">{schoolData.email}</p>
                     <p className="text-gray-600">info@ipsbagaha.com</p>
                   </div>
                 </div>
               </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold mb-6">Send us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Full Name *</label>
                  <Input required name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email *</label>
                    <Input required type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Phone *</label>
                    <Input required type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91..." />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Subject</label>
                  <Input name="subject" value={formData.subject} onChange={handleChange} placeholder="Admission Inquiry / General Question" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Message *</label>
                  <Textarea required name="message" value={formData.message} onChange={handleChange} placeholder="How can we help you?" rows={4} />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-blue-800 text-white font-bold py-4"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Map Embed */}
      <section className="h-[400px] w-full bg-gray-200">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.605634690835!2d84.0900!3d27.1000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDA2JzAwLjAiTiA4NMKwMDUnMjQuMCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy"
          title="School Location"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;
