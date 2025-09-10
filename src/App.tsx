import { useState } from "react";
import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { AptitudeQuiz } from "./components/AptitudeQuiz";
import { CourseRecommendations } from "./components/CourseRecommendations";
import { CollegeDirectory } from "./components/CollegeDirectory";
import { CareerPathMapping } from "./components/CareerPathMapping";
import { TimelineTracker } from "./components/TimelineTracker";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  const renderSection = () => {
    switch (activeSection) {
      case "home":
        return <HeroSection />;
      case "quiz":
        return <AptitudeQuiz />;
      case "courses":
        return <CourseRecommendations />;
      case "colleges":
        return <CollegeDirectory />;
      case "careers":
        return <CareerPathMapping />;
      case "timeline":
        return <TimelineTracker />;
      default:
        return <HeroSection />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 dark relative overflow-hidden">
      {/* Animated glowing background objects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Large purple gradient blob */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-full blur-3xl animate-pulse"></div>
        
        {/* Medium blue gradient blob */}
        <div className="absolute top-1/4 -left-32 w-64 h-64 bg-gradient-to-br from-blue-600/25 to-cyan-500/25 rounded-full blur-3xl animate-bounce" style={{animationDuration: '6s'}}></div>
        
        {/* Small accent blob */}
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-gradient-to-br from-indigo-600/20 to-purple-500/20 rounded-full blur-2xl animate-pulse" style={{animationDelay: '2s'}}></div>
        
        {/* Floating particles */}
        <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-gradient-to-br from-emerald-500/15 to-teal-500/15 rounded-full blur-xl animate-ping" style={{animationDuration: '4s'}}></div>
        
        {/* Bottom accent */}
        <div className="absolute -bottom-32 left-1/4 w-96 h-96 bg-gradient-to-tr from-violet-600/20 to-fuchsia-600/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        
        {/* Subtle grid overlay */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Content with backdrop blur for glass effect */}
      <div className="relative z-10">
        <Navigation 
          activeSection={activeSection} 
          onSectionChange={setActiveSection} 
        />
        
        <main className="pt-0">
          {renderSection()}
        </main>
      </div>
      
      {/* Footer with glass effect */}
      <footer className="relative z-10 bg-gray-900/80 backdrop-blur-xl border-t border-gray-700/50 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-white mb-4">EduAdvisor</h3>
              <p className="text-gray-300 text-sm">
                Your one-stop personalized career and education advisor for government colleges in Jammu & Kashmir.
              </p>
            </div>
            
            <div>
              <h4 className="text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => setActiveSection('quiz')} className="text-gray-300 hover:text-purple-400 transition-colors">Aptitude Quiz</button></li>
                <li><button onClick={() => setActiveSection('courses')} className="text-gray-300 hover:text-purple-400 transition-colors">Course Recommendations</button></li>
                <li><button onClick={() => setActiveSection('colleges')} className="text-gray-300 hover:text-purple-400 transition-colors">College Directory</button></li>
                <li><button onClick={() => setActiveSection('careers')} className="text-gray-300 hover:text-purple-400 transition-colors">Career Paths</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>FAQs</li>
                <li>Student Resources</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white mb-4">Contact</h4>
              <div className="text-sm text-gray-300 space-y-2">
                <p>Higher Education Department</p>
                <p>Government of Jammu & Kashmir</p>
                <p>Email: info@eduadvisor.jk.gov.in</p>
                <p>Phone: +91-191-2500000</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700/50 mt-8 pt-8 text-center">
            <p className="text-gray-300 text-sm">
              © 2025 Government of Jammu & Kashmir - Higher Education Department. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}