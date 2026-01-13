import React, { useState } from 'react';
import { CheckCircle, Calendar, FileText, UserCheck, School } from 'lucide-react';
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { toast } from "sonner";
import axios from 'axios';

const Admissions = () => {
  const [formData, setFormData] = useState({
    parentName: '',
    email: '',
    phone: '',
    studentName: '',
    studentAge: '',
    grade: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (value) => {
    setFormData({ ...formData, grade: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      // API call to backend
      const response = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/admissions`, formData);
      if (response.status === 200 || response.status === 201) {
        toast.success("Inquiry submitted successfully! We will contact you shortly.");
        setFormData({
            parentName: '', email: '', phone: '', studentName: '', studentAge: '', grade: '', message: ''
        });
      }
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("Failed to submit inquiry. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = [
    { title: 'Inquiry', icon: FileText, desc: 'Submit online inquiry form' },
    { title: 'Campus Visit', icon: School, desc: 'Tour our facilities' },
    { title: 'Application', icon: FileText, desc: 'Fill admission form' },
    { title: 'Assessment', icon: UserCheck, desc: 'Student interaction' },
    { title: 'Enrollment', icon: CheckCircle, desc: 'Fee payment & admission' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Header */}
      <section className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Admissions Open 2025-26</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Join the International Public School family. Your child's journey to excellence starts here.
          </p>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Admission Process</h2>
          <div className="flex flex-wrap justify-center gap-8 md:gap-4 relative">
             {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-20 right-20 h-0.5 bg-gray-200 -z-10"></div>
            
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center w-full sm:w-1/3 md:w-1/6">
                <div className="w-24 h-24 bg-white border-4 border-blue-100 rounded-full flex items-center justify-center text-primary mb-4 shadow-sm z-10">
                  <step.icon size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
            
            {/* Left: Info */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Apply Now</h2>
              <p className="text-gray-600 mb-8 text-lg">
                We are currently accepting applications for the academic year 2025-26. 
                Please fill out the form to start the admission process or schedule a campus visit.
              </p>
              
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
                <h3 className="font-bold text-xl mb-4 text-primary">Eligibility Criteria</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex gap-2"><CheckCircle size={18} className="text-green-500 mt-1" /> Nursery: 3+ years as of March 31st</li>
                  <li className="flex gap-2"><CheckCircle size={18} className="text-green-500 mt-1" /> LKG: 4+ years as of March 31st</li>
                  <li className="flex gap-2"><CheckCircle size={18} className="text-green-500 mt-1" /> UKG: 5+ years as of March 31st</li>
                  <li className="flex gap-2"><CheckCircle size={18} className="text-green-500 mt-1" /> Class 1: 6+ years as of March 31st</li>
                </ul>
              </div>

              <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                <h3 className="font-bold text-xl mb-4 text-primary">Documents Required</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Birth Certificate</li>
                  <li>• Aadhar Card (Student & Parents)</li>
                  <li>• Transfer Certificate (if applicable)</li>
                  <li>• Previous Report Card</li>
                  <li>• Passport size photographs</li>
                </ul>
              </div>
            </div>

            {/* Right: Form */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold mb-6">Admission Inquiry Form</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div className="space-y-2">
                      <label className="text-sm font-medium">Parent Name *</label>
                      <Input 
                        required 
                        name="parentName" 
                        value={formData.parentName} 
                        onChange={handleChange} 
                        placeholder="Your Name" 
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-sm font-medium">Student Name *</label>
                      <Input 
                        required 
                        name="studentName" 
                        value={formData.studentName} 
                        onChange={handleChange} 
                        placeholder="Child's Name" 
                      />
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div className="space-y-2">
                      <label className="text-sm font-medium">Email Address *</label>
                      <Input 
                        required 
                        type="email" 
                        name="email" 
                        value={formData.email} 
                        onChange={handleChange} 
                        placeholder="john@example.com" 
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-sm font-medium">Phone Number *</label>
                      <Input 
                        required 
                        type="tel" 
                        name="phone" 
                        value={formData.phone} 
                        onChange={handleChange} 
                        placeholder="+91 98765 43210" 
                      />
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div className="space-y-2">
                      <label className="text-sm font-medium">Student Age</label>
                      <Input 
                        type="number" 
                        name="studentAge" 
                        value={formData.studentAge} 
                        onChange={handleChange} 
                        placeholder="Age in years" 
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-sm font-medium">Applying For Class *</label>
                      <Select onValueChange={handleSelectChange} required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select Class" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="nursery">Nursery</SelectItem>
                          <SelectItem value="lkg">LKG</SelectItem>
                          <SelectItem value="ukg">UKG</SelectItem>
                          <SelectItem value="1">Class 1</SelectItem>
                          <SelectItem value="2">Class 2</SelectItem>
                          <SelectItem value="3">Class 3</SelectItem>
                          <SelectItem value="4">Class 4</SelectItem>
                          <SelectItem value="5">Class 5</SelectItem>
                          <SelectItem value="6">Class 6</SelectItem>
                          <SelectItem value="7">Class 7</SelectItem>
                          <SelectItem value="8">Class 8</SelectItem>
                          <SelectItem value="9">Class 9</SelectItem>
                          <SelectItem value="10">Class 10</SelectItem>
                        </SelectContent>
                      </Select>
                   </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Message / Specific Questions</label>
                  <Textarea 
                    name="message" 
                    value={formData.message} 
                    onChange={handleChange} 
                    placeholder="Any specific requirements or questions..." 
                    rows={4} 
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold py-6 text-lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Inquiry'}
                </Button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Admissions;
