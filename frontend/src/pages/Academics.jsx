import React from 'react';
import { BookOpen, Monitor, Music, Activity } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";

const Academics = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Header */}
      <section className="bg-slate-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Academic Excellence</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            A comprehensive curriculum designed to foster critical thinking and lifelong learning.
          </p>
        </div>
      </section>

      {/* Curriculum Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="primary" className="w-full max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
              <TabsTrigger value="pre-primary">Pre-Primary</TabsTrigger>
              <TabsTrigger value="primary">Primary</TabsTrigger>
              <TabsTrigger value="middle">Middle School</TabsTrigger>
              <TabsTrigger value="high">High School</TabsTrigger>
            </TabsList>

            <TabsContent value="pre-primary">
              <Card>
                <CardHeader>
                  <CardTitle>Nursery, LKG, UKG</CardTitle>
                  <CardDescription>Foundation Years (Ages 3-5)</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">
                    Our pre-primary curriculum focuses on play-based learning, social interaction, and developing fine motor skills. We provide a safe, colorful, and stimulating environment.
                  </p>
                  <ul className="list-disc pl-5 text-gray-600 space-y-2">
                    <li>Montessori-inspired activities</li>
                    <li>Phonics and language development</li>
                    <li>Basic numeracy concepts</li>
                    <li>Creative arts and music</li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="primary">
              <Card>
                <CardHeader>
                  <CardTitle>Classes 1 to 5</CardTitle>
                  <CardDescription>Building Blocks (Ages 6-10)</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">
                    The primary years emphasize foundational literacy and numeracy, along with environmental awareness and logical reasoning.
                  </p>
                  <ul className="list-disc pl-5 text-gray-600 space-y-2">
                    <li>English, Hindi, Mathematics, EVS</li>
                    <li>Computer Science introduction</li>
                    <li>Value education and life skills</li>
                    <li>Project-based learning approach</li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="middle">
              <Card>
                <CardHeader>
                  <CardTitle>Classes 6 to 8</CardTitle>
                  <CardDescription>Exploratory Years (Ages 11-13)</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">
                     Students begin to explore subjects in depth, developing critical thinking and analytical skills. The curriculum aligns with national standards.
                  </p>
                  <ul className="list-disc pl-5 text-gray-600 space-y-2">
                    <li>Specialized Sciences (Physics, Chem, Bio)</li>
                    <li>Social Sciences (History, Civics, Geography)</li>
                    <li>Third Language option (Sanskrit)</li>
                    <li>Advanced Computer Applications</li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="high">
              <Card>
                <CardHeader>
                  <CardTitle>Classes 9 & 10</CardTitle>
                  <CardDescription>Preparation for Future (Ages 14-16)</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">
                    Rigorous academic preparation for board examinations, focusing on conceptual clarity and application of knowledge.
                  </p>
                  <ul className="list-disc pl-5 text-gray-600 space-y-2">
                    <li>Intensive coaching for Mathematics & Science</li>
                    <li>Career counseling and guidance</li>
                    <li>Regular mock tests and assessments</li>
                    <li>Laboratory practicals</li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Co-Curricular */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
           <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Beyond The Classroom</h2>
           <div className="grid md:grid-cols-3 gap-8">
             <div className="bg-white p-6 rounded-xl shadow-sm">
               <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-accent mb-4">
                 <Activity size={24} />
               </div>
               <h3 className="text-xl font-bold mb-3">Sports & Physical Ed.</h3>
               <p className="text-gray-600">Cricket, Football, Badminton, Yoga, and Athletics to ensure physical fitness and team spirit.</p>
             </div>
             <div className="bg-white p-6 rounded-xl shadow-sm">
               <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 mb-4">
                 <Music size={24} />
               </div>
               <h3 className="text-xl font-bold mb-3">Arts & Culture</h3>
               <p className="text-gray-600">Music, Dance, Drama, and Fine Arts to nurture creativity and self-expression.</p>
             </div>
             <div className="bg-white p-6 rounded-xl shadow-sm">
               <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                 <Monitor size={24} />
               </div>
               <h3 className="text-xl font-bold mb-3">Tech & Innovation</h3>
               <p className="text-gray-600">Coding clubs, Science exhibitions, and Robotics workshops to foster innovation.</p>
             </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Academics;
