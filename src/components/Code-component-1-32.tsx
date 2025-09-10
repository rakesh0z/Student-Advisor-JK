import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Progress } from "./ui/progress";
import { TreePine, Briefcase, GraduationCap, TrendingUp, Users, DollarSign, Clock } from "lucide-react";

interface CareerPath {
  id: string;
  title: string;
  description: string;
  courses: string[];
  jobRoles: {
    entry: string[];
    mid: string[];
    senior: string[];
  };
  salaryRange: {
    entry: string;
    mid: string;
    senior: string;
  };
  skills: string[];
  industries: string[];
  growth: string;
  timeToJob: string;
  exams: string[];
}

const careerPaths: CareerPath[] = [
  {
    id: "arts",
    title: "Arts & Humanities",
    description: "Creative and analytical careers in literature, social sciences, and humanities",
    courses: ["B.A. English", "B.A. History", "B.A. Psychology", "B.A. Political Science", "B.F.A.", "B.A. Journalism"],
    jobRoles: {
      entry: ["Content Writer", "Junior Journalist", "Teaching Assistant", "Social Worker", "Administrative Assistant"],
      mid: ["Senior Writer", "News Reporter", "Counselor", "Program Manager", "Government Officer"],
      senior: ["Editor-in-Chief", "Principal", "Senior Psychologist", "Director", "Commissioner"]
    },
    salaryRange: {
      entry: "₹2.5-4 LPA",
      mid: "₹5-8 LPA",
      senior: "₹10-15 LPA"
    },
    skills: ["Communication", "Critical Thinking", "Research", "Writing", "Analysis", "Empathy"],
    industries: ["Media", "Education", "Government", "NGOs", "Publishing", "Healthcare"],
    growth: "Steady with specialization opportunities",
    timeToJob: "6 months - 1 year",
    exams: ["UPSC", "State PSC", "UGC NET", "Bank PO", "SSC"]
  },
  {
    id: "science",
    title: "Science & Research",
    description: "Research-oriented careers in pure and applied sciences",
    courses: ["B.Sc. Physics", "B.Sc. Chemistry", "B.Sc. Mathematics", "B.Sc. Biology", "B.Sc. Environmental Science"],
    jobRoles: {
      entry: ["Lab Technician", "Research Assistant", "Quality Analyst", "Field Researcher", "Junior Scientist"],
      mid: ["Research Scientist", "Lab Manager", "Quality Manager", "Environmental Consultant", "Data Analyst"],
      senior: ["Principal Scientist", "Research Director", "Department Head", "Consultant", "Professor"]
    },
    salaryRange: {
      entry: "₹3-5 LPA",
      mid: "₹6-10 LPA",
      senior: "₹12-20 LPA"
    },
    skills: ["Analytical Thinking", "Laboratory Skills", "Data Analysis", "Problem Solving", "Attention to Detail"],
    industries: ["Pharmaceuticals", "Research Institutes", "Government Labs", "Environmental Agencies", "Healthcare"],
    growth: "High demand in research and development",
    timeToJob: "3-6 months",
    exams: ["CSIR NET", "GATE", "JAM", "ISRO", "DRDO"]
  },
  {
    id: "commerce",
    title: "Commerce & Business",
    description: "Business-focused careers in finance, management, and entrepreneurship",
    courses: ["B.Com", "BBA", "B.Com (Hons)", "B.A. Economics", "BMS"],
    jobRoles: {
      entry: ["Accountant", "Sales Executive", "Business Analyst", "Finance Associate", "Marketing Associate"],
      mid: ["Manager", "Senior Analyst", "Team Lead", "Branch Manager", "Business Consultant"],
      senior: ["General Manager", "Director", "CFO", "CEO", "Entrepreneur"]
    },
    salaryRange: {
      entry: "₹3-6 LPA",
      mid: "₹7-12 LPA",
      senior: "₹15-25+ LPA"
    },
    skills: ["Financial Analysis", "Leadership", "Communication", "Strategic Thinking", "Project Management"],
    industries: ["Banking", "Insurance", "Consulting", "Retail", "Manufacturing", "Startups"],
    growth: "Excellent growth opportunities with experience",
    timeToJob: "2-4 months",
    exams: ["CA", "CS", "CMA", "Bank PO", "MBA Entrance"]
  },
  {
    id: "technical",
    title: "Technology & Engineering",
    description: "Technical careers in software, hardware, and emerging technologies",
    courses: ["B.Tech CSE", "BCA", "B.Sc. IT", "B.Tech Electronics", "Diploma in Engineering"],
    jobRoles: {
      entry: ["Software Developer", "Web Developer", "System Administrator", "Technical Support", "QA Tester"],
      mid: ["Senior Developer", "DevOps Engineer", "Team Lead", "Product Manager", "System Architect"],
      senior: ["Technical Director", "CTO", "Principal Engineer", "Consultant", "Founder"]
    },
    salaryRange: {
      entry: "₹4-8 LPA",
      mid: "₹8-15 LPA",
      senior: "₹20-40+ LPA"
    },
    skills: ["Programming", "Problem Solving", "System Design", "Continuous Learning", "Collaboration"],
    industries: ["IT Services", "Product Companies", "Startups", "Government", "Healthcare", "Fintech"],
    growth: "Rapid growth with high demand",
    timeToJob: "1-3 months",
    exams: ["GATE", "Company Interviews", "Certifications", "Competitive Programming"]
  }
];

export function CareerPathMapping() {
  const [selectedPath, setSelectedPath] = useState<CareerPath>(careerPaths[0]);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-gray-900 dark:text-white mb-4">Career Path Mapping</h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Explore detailed career trajectories for different streams. Understand the courses, job roles, 
          salary expectations, and growth opportunities in each field.
        </p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Career Path Selection */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TreePine className="h-5 w-5" />
                <span>Career Streams</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {careerPaths.map((path) => (
                <Button
                  key={path.id}
                  variant={selectedPath.id === path.id ? "default" : "outline"}
                  className="w-full justify-start"
                  onClick={() => setSelectedPath(path)}
                >
                  {path.title}
                </Button>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Career Path Details */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>{selectedPath.title}</CardTitle>
              <CardDescription>{selectedPath.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="courses">Courses</TabsTrigger>
                  <TabsTrigger value="careers">Careers</TabsTrigger>
                  <TabsTrigger value="growth">Growth</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="flex items-center space-x-2 text-lg">
                          <Clock className="h-5 w-5 text-green-600" />
                          <span>Time to Employment</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl text-green-600">{selectedPath.timeToJob}</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="flex items-center space-x-2 text-lg">
                          <TrendingUp className="h-5 w-5 text-blue-600" />
                          <span>Growth Outlook</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{selectedPath.growth}</p>
                      </CardContent>
                    </Card>
                  </div>

                  <div>
                    <h4 className="mb-3">Key Skills Required</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedPath.skills.map((skill, index) => (
                        <Badge key={index} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-3">Major Industries</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedPath.industries.map((industry, index) => (
                        <Badge key={index} variant="outline">
                          {industry}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="courses" className="space-y-4">
                  <h4>Available Degree Courses</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {selectedPath.courses.map((course, index) => (
                      <Card key={index}>
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-3">
                            <GraduationCap className="h-5 w-5 text-indigo-600" />
                            <span>{course}</span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <div className="mt-6">
                    <h4 className="mb-3">Relevant Competitive Exams</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedPath.exams.map((exam, index) => (
                        <Badge key={index} variant="default">
                          {exam}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="careers" className="space-y-6">
                  <div className="space-y-6">
                    <div>
                      <h4 className="mb-3 flex items-center space-x-2">
                        <Users className="h-5 w-5 text-green-600" />
                        <span>Entry Level (0-2 years)</span>
                      </h4>
                      <div className="bg-green-50 dark:bg-green-900/10 p-4 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-green-800 dark:text-green-200">Salary Range: {selectedPath.salaryRange.entry}</span>
                          <Progress value={25} className="w-20" />
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {selectedPath.jobRoles.entry.map((role, index) => (
                            <Badge key={index} variant="secondary">
                              {role}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="mb-3 flex items-center space-x-2">
                        <Briefcase className="h-5 w-5 text-blue-600" />
                        <span>Mid Level (3-7 years)</span>
                      </h4>
                      <div className="bg-blue-50 dark:bg-blue-900/10 p-4 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-blue-800 dark:text-blue-200">Salary Range: {selectedPath.salaryRange.mid}</span>
                          <Progress value={60} className="w-20" />
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {selectedPath.jobRoles.mid.map((role, index) => (
                            <Badge key={index} variant="secondary">
                              {role}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="mb-3 flex items-center space-x-2">
                        <TrendingUp className="h-5 w-5 text-purple-600" />
                        <span>Senior Level (8+ years)</span>
                      </h4>
                      <div className="bg-purple-50 dark:bg-purple-900/10 p-4 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-purple-800 dark:text-purple-200">Salary Range: {selectedPath.salaryRange.senior}</span>
                          <Progress value={90} className="w-20" />
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {selectedPath.jobRoles.senior.map((role, index) => (
                            <Badge key={index} variant="secondary">
                              {role}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="growth" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <DollarSign className="h-5 w-5 text-green-600" />
                        <span>Salary Progression</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span>Entry Level</span>
                          <span className="text-green-600">{selectedPath.salaryRange.entry}</span>
                        </div>
                        <Progress value={30} />
                        
                        <div className="flex justify-between items-center">
                          <span>Mid Level</span>
                          <span className="text-blue-600">{selectedPath.salaryRange.mid}</span>
                        </div>
                        <Progress value={60} />
                        
                        <div className="flex justify-between items-center">
                          <span>Senior Level</span>
                          <span className="text-purple-600">{selectedPath.salaryRange.senior}</span>
                        </div>
                        <Progress value={90} />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <h4 className="mb-3">Career Growth Tips</h4>
                      <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                        <li>• Continuously update your skills through certifications and courses</li>
                        <li>• Build a strong professional network in your industry</li>
                        <li>• Seek mentorship from experienced professionals</li>
                        <li>• Take on challenging projects to demonstrate your capabilities</li>
                        <li>• Consider higher education or specialization in your field</li>
                      </ul>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}