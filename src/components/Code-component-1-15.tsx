import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { GraduationCap, Users, BookOpen, Target } from "lucide-react";

export function HeroSection() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 px-6 py-16 lg:px-8 lg:py-24">
          <div className="lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">
            <div>
              <h1 className="tracking-tight text-gray-900 dark:text-white">
                Your Gateway to Smart Career Decisions
              </h1>
              <p className="mt-6 text-gray-600 dark:text-gray-300">
                Discover the perfect educational path with our AI-powered career advisor. 
                Get personalized course recommendations, explore nearby government colleges, 
                and make informed decisions about your future.
              </p>
              
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700">
                  Take Aptitude Quiz
                </Button>
                <Button variant="outline" size="lg">
                  Explore Colleges
                </Button>
              </div>

              <div className="mt-12 grid grid-cols-2 gap-8 lg:grid-cols-4">
                <div className="text-center">
                  <div className="flex justify-center mb-2">
                    <GraduationCap className="h-8 w-8 text-indigo-600" />
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">500+ Courses</p>
                </div>
                <div className="text-center">
                  <div className="flex justify-center mb-2">
                    <Users className="h-8 w-8 text-indigo-600" />
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">10K+ Students</p>
                </div>
                <div className="text-center">
                  <div className="flex justify-center mb-2">
                    <BookOpen className="h-8 w-8 text-indigo-600" />
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">200+ Colleges</p>
                </div>
                <div className="text-center">
                  <div className="flex justify-center mb-2">
                    <Target className="h-8 w-8 text-indigo-600" />
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">95% Success</p>
                </div>
              </div>
            </div>

            <div className="mt-12 lg:mt-0">
              <div className="relative">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1639548538099-6f7f9aec3b92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwZWR1Y2F0aW9ufGVufDF8fHx8MTc1NzQ0NzkxNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Students studying"
                  className="w-full h-96 object-cover rounded-lg shadow-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}