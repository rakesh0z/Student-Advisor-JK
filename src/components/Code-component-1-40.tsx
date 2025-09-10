import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Progress } from "./ui/progress";
import { BookOpen, Star, TrendingUp, Users, Clock, Target, Search, Filter } from "lucide-react";

interface Course {
  id: number;
  name: string;
  fullName: string;
  stream: string;
  duration: string;
  level: "undergraduate" | "postgraduate" | "diploma";
  description: string;
  subjects: string[];
  careerOptions: string[];
  averageSalary: string;
  demandRating: number;
  difficultyLevel: "Easy" | "Medium" | "Hard";
  jobMarketTrend: "Growing" | "Stable" | "Declining";
  admissionRequirements: string[];
  topColleges: string[];
  skills: string[];
}

const mockCourses: Course[] = [
  {
    id: 1,
    name: "B.A. English",
    fullName: "Bachelor of Arts in English",
    stream: "Arts",
    duration: "3 years",
    level: "undergraduate",
    description: "Study literature, language, and communication skills with focus on critical thinking and creative expression.",
    subjects: ["English Literature", "Poetry", "Drama", "Linguistics", "Creative Writing", "Communication Skills"],
    careerOptions: ["Content Writer", "Journalist", "Teacher", "Editor", "Copywriter", "Publishing Professional"],
    averageSalary: "₹3-6 LPA",
    demandRating: 7,
    difficultyLevel: "Medium",
    jobMarketTrend: "Growing",
    admissionRequirements: ["12th Pass", "English Subject", "Minimum 50% marks"],
    topColleges: ["University of Kashmir", "Government College Jammu", "Government College for Women Srinagar"],
    skills: ["Writing", "Communication", "Research", "Critical Analysis", "Language Proficiency"]
  },
  {
    id: 2,
    name: "B.Sc. Computer Science",
    fullName: "Bachelor of Science in Computer Science",
    stream: "Science",
    duration: "3 years",
    level: "undergraduate",
    description: "Comprehensive program covering programming, algorithms, database systems, and software development.",
    subjects: ["Programming", "Data Structures", "Database Systems", "Computer Networks", "Software Engineering", "Web Development"],
    careerOptions: ["Software Developer", "Web Developer", "System Administrator", "Database Administrator", "IT Consultant"],
    averageSalary: "₹4-8 LPA",
    demandRating: 9,
    difficultyLevel: "Hard",
    jobMarketTrend: "Growing",
    admissionRequirements: ["12th Science", "Mathematics/Computer Science", "Minimum 60% marks"],
    topColleges: ["University of Kashmir", "Islamic University of Science & Technology", "Government College Jammu"],
    skills: ["Programming", "Problem Solving", "Logical Thinking", "Software Development", "Database Management"]
  },
  {
    id: 3,
    name: "B.Com",
    fullName: "Bachelor of Commerce",
    stream: "Commerce",
    duration: "3 years",
    level: "undergraduate",
    description: "Business-focused degree covering accounting, finance, economics, and business management principles.",
    subjects: ["Accounting", "Business Economics", "Business Law", "Cost Accounting", "Corporate Accounting", "Taxation"],
    careerOptions: ["Accountant", "Financial Analyst", "Business Analyst", "Banking Professional", "Tax Consultant"],
    averageSalary: "₹3-7 LPA",
    demandRating: 8,
    difficultyLevel: "Medium",
    jobMarketTrend: "Stable",
    admissionRequirements: ["12th Pass", "Commerce/Any Stream", "Minimum 50% marks"],
    topColleges: ["University of Kashmir", "Government College Jammu", "Government Degree College Baramulla"],
    skills: ["Financial Analysis", "Accounting", "Business Communication", "Data Analysis", "Management"]
  },
  {
    id: 4,
    name: "B.Sc. Physics",
    fullName: "Bachelor of Science in Physics",
    stream: "Science",
    duration: "3 years",
    level: "undergraduate",
    description: "Fundamental study of matter, energy, and their interactions with focus on theoretical and experimental physics.",
    subjects: ["Classical Mechanics", "Quantum Physics", "Thermodynamics", "Electromagnetism", "Optics", "Modern Physics"],
    careerOptions: ["Research Scientist", "Physics Teacher", "Lab Technician", "Technical Writer", "Quality Analyst"],
    averageSalary: "₹3-6 LPA",
    demandRating: 6,
    difficultyLevel: "Hard",
    jobMarketTrend: "Stable",
    admissionRequirements: ["12th Science", "Physics, Chemistry, Mathematics", "Minimum 60% marks"],
    topColleges: ["University of Kashmir", "Government College Jammu", "Islamic University of Science & Technology"],
    skills: ["Analytical Thinking", "Mathematical Skills", "Research", "Laboratory Skills", "Problem Solving"]
  },
  {
    id: 5,
    name: "BBA",
    fullName: "Bachelor of Business Administration",
    stream: "Management",
    duration: "3 years",
    level: "undergraduate",
    description: "Management-focused program covering all aspects of business administration and leadership skills.",
    subjects: ["Management Principles", "Marketing", "Finance", "Human Resources", "Operations Management", "Business Strategy"],
    careerOptions: ["Manager", "Business Analyst", "Marketing Executive", "HR Executive", "Operations Manager"],
    averageSalary: "₹4-8 LPA",
    demandRating: 8,
    difficultyLevel: "Medium",
    jobMarketTrend: "Growing",
    admissionRequirements: ["12th Pass", "Any Stream", "Minimum 50% marks", "Entrance Test"],
    topColleges: ["University of Kashmir", "Islamic University of Science & Technology", "Government College Jammu"],
    skills: ["Leadership", "Communication", "Strategic Thinking", "Team Management", "Business Analysis"]
  },
  {
    id: 6,
    name: "B.A. Psychology",
    fullName: "Bachelor of Arts in Psychology",
    stream: "Arts",
    duration: "3 years",
    level: "undergraduate",
    description: "Study of human behavior, mental processes, and psychological principles with practical applications.",
    subjects: ["General Psychology", "Developmental Psychology", "Social Psychology", "Cognitive Psychology", "Research Methods", "Counseling"],
    careerOptions: ["Counselor", "HR Professional", "Social Worker", "Researcher", "Mental Health Assistant"],
    averageSalary: "₹3-6 LPA",
    demandRating: 7,
    difficultyLevel: "Medium",
    jobMarketTrend: "Growing",
    admissionRequirements: ["12th Pass", "Any Stream", "Minimum 50% marks"],
    topColleges: ["University of Kashmir", "Government College for Women Srinagar", "Government College Jammu"],
    skills: ["Empathy", "Communication", "Research", "Analysis", "Counseling"]
  }
];

export function CourseRecommendations() {
  const [searchTerm, setSearchTerm] = useState("");
  const [streamFilter, setStreamFilter] = useState("all");
  const [levelFilter, setLevelFilter] = useState("all");
  const [filteredCourses, setFilteredCourses] = useState(mockCourses);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const handleSearch = () => {
    let filtered = mockCourses;

    if (searchTerm) {
      filtered = filtered.filter(course =>
        course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (streamFilter !== "all") {
      filtered = filtered.filter(course =>
        course.stream.toLowerCase() === streamFilter.toLowerCase()
      );
    }

    if (levelFilter !== "all") {
      filtered = filtered.filter(course =>
        course.level === levelFilter
      );
    }

    setFilteredCourses(filtered);
  };

  const getDifficultyColor = (level: string) => {
    switch (level) {
      case "Easy":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300";
      case "Medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300";
      case "Hard":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300";
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "Growing":
        return <TrendingUp className="h-4 w-4 text-green-600" />;
      case "Stable":
        return <Target className="h-4 w-4 text-blue-600" />;
      case "Declining":
        return <TrendingUp className="h-4 w-4 text-red-600 rotate-180" />;
      default:
        return <Target className="h-4 w-4 text-gray-600" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-gray-900 dark:text-white mb-4">Course Recommendations</h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Discover the perfect course for your career goals. Compare different programs, 
          understand career prospects, and make informed educational decisions.
        </p>
      </div>

      {/* Search and Filters */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Search className="h-5 w-5" />
            <span>Find Your Perfect Course</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <Input
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Select value={streamFilter} onValueChange={setStreamFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Stream" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Streams</SelectItem>
                <SelectItem value="arts">Arts</SelectItem>
                <SelectItem value="science">Science</SelectItem>
                <SelectItem value="commerce">Commerce</SelectItem>
                <SelectItem value="management">Management</SelectItem>
              </SelectContent>
            </Select>
            <Select value={levelFilter} onValueChange={setLevelFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="undergraduate">Undergraduate</SelectItem>
                <SelectItem value="postgraduate">Postgraduate</SelectItem>
                <SelectItem value="diploma">Diploma</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={handleSearch}>Search</Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Course List */}
        <div className="lg:col-span-2 space-y-4">
          {filteredCourses.map((course) => (
            <Card 
              key={course.id} 
              className={`cursor-pointer transition-all hover:shadow-lg ${
                selectedCourse?.id === course.id ? 'ring-2 ring-indigo-500' : ''
              }`}
              onClick={() => setSelectedCourse(course)}
            >
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-indigo-800 dark:text-indigo-200 mb-1">{course.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{course.fullName}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline">{course.stream}</Badge>
                    <Badge className={getDifficultyColor(course.difficultyLevel)}>
                      {course.difficultyLevel}
                    </Badge>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">{course.description}</p>

                <div className="grid md:grid-cols-3 gap-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">{course.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">{course.averageSalary}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getTrendIcon(course.jobMarketTrend)}
                    <span className="text-sm">{course.jobMarketTrend}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-500">Market Demand:</span>
                    <Progress value={course.demandRating * 10} className="w-20" />
                    <span className="text-sm">{course.demandRating}/10</span>
                  </div>
                  <Button variant="ghost" size="sm">
                    View Details →
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Course Details Panel */}
        <div className="lg:col-span-1">
          {selectedCourse ? (
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BookOpen className="h-5 w-5 text-indigo-600" />
                  <span>{selectedCourse.name}</span>
                </CardTitle>
                <CardDescription>{selectedCourse.fullName}</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="overview" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
                    <TabsTrigger value="careers">Careers</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="space-y-4">
                    <div>
                      <h4 className="mb-2">Course Information</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Duration:</span>
                          <span>{selectedCourse.duration}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Level:</span>
                          <span className="capitalize">{selectedCourse.level}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Difficulty:</span>
                          <Badge className={getDifficultyColor(selectedCourse.difficultyLevel)} size="sm">
                            {selectedCourse.difficultyLevel}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="mb-2">Admission Requirements</h4>
                      <ul className="text-sm space-y-1">
                        {selectedCourse.admissionRequirements.map((req, index) => (
                          <li key={index} className="text-gray-600 dark:text-gray-300">• {req}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="mb-2">Top Colleges</h4>
                      <ul className="text-sm space-y-1">
                        {selectedCourse.topColleges.map((college, index) => (
                          <li key={index} className="text-gray-600 dark:text-gray-300">• {college}</li>
                        ))}
                      </ul>
                    </div>
                  </TabsContent>

                  <TabsContent value="curriculum" className="space-y-4">
                    <div>
                      <h4 className="mb-2">Core Subjects</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedCourse.subjects.map((subject, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {subject}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="mb-2">Skills You'll Develop</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedCourse.skills.map((skill, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="careers" className="space-y-4">
                    <div>
                      <h4 className="mb-2">Career Options</h4>
                      <ul className="text-sm space-y-1">
                        {selectedCourse.careerOptions.map((career, index) => (
                          <li key={index} className="text-gray-600 dark:text-gray-300">• {career}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="mb-2">Salary Expectations</h4>
                      <div className="text-lg text-green-600">{selectedCourse.averageSalary}</div>
                      <p className="text-xs text-gray-500">Average starting salary range</p>
                    </div>

                    <div>
                      <h4 className="mb-2">Job Market Analysis</h4>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm">Market Demand</span>
                        <span className="text-sm">{selectedCourse.demandRating}/10</span>
                      </div>
                      <Progress value={selectedCourse.demandRating * 10} />
                      <div className="flex items-center space-x-2 mt-2">
                        {getTrendIcon(selectedCourse.jobMarketTrend)}
                        <span className="text-sm">{selectedCourse.jobMarketTrend} Trend</span>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          ) : (
            <Card className="sticky top-6">
              <CardContent className="p-6 text-center">
                <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-gray-500 dark:text-gray-400 mb-2">Select a Course</h3>
                <p className="text-gray-400 dark:text-gray-500 text-sm">
                  Click on any course from the list to view detailed information
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-12">
          <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-gray-500 dark:text-gray-400 mb-2">No courses found</h3>
          <p className="text-gray-400 dark:text-gray-500">Try adjusting your search criteria</p>
        </div>
      )}
    </div>
  );
}