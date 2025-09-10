import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { ChevronRight, ChevronLeft, Brain, CheckCircle } from "lucide-react";

interface Question {
  id: number;
  question: string;
  options: { value: string; label: string; category: string }[];
}

const quizQuestions: Question[] = [
  {
    id: 1,
    question: "What type of activities do you enjoy most?",
    options: [
      { value: "creative", label: "Creative writing, art, music", category: "arts" },
      { value: "analytical", label: "Solving math problems, analyzing data", category: "science" },
      { value: "business", label: "Managing projects, sales presentations", category: "commerce" },
      { value: "technical", label: "Building things, coding, mechanics", category: "technical" }
    ]
  },
  {
    id: 2,
    question: "Which subject interests you the most?",
    options: [
      { value: "literature", label: "Literature and Languages", category: "arts" },
      { value: "physics", label: "Physics and Mathematics", category: "science" },
      { value: "economics", label: "Economics and Business Studies", category: "commerce" },
      { value: "computer", label: "Computer Science and Technology", category: "technical" }
    ]
  },
  {
    id: 3,
    question: "What's your preferred work environment?",
    options: [
      { value: "creative_space", label: "Creative studios, museums, media houses", category: "arts" },
      { value: "lab", label: "Laboratories, research centers", category: "science" },
      { value: "office", label: "Corporate offices, banks, consulting firms", category: "commerce" },
      { value: "tech_hub", label: "Tech companies, startups, innovation labs", category: "technical" }
    ]
  },
  {
    id: 4,
    question: "Which activity energizes you most?",
    options: [
      { value: "expressing", label: "Expressing ideas through various mediums", category: "arts" },
      { value: "discovering", label: "Discovering how things work", category: "science" },
      { value: "leading", label: "Leading teams and making strategic decisions", category: "commerce" },
      { value: "building", label: "Building and creating digital solutions", category: "technical" }
    ]
  },
  {
    id: 5,
    question: "What motivates you most in your studies?",
    options: [
      { value: "creativity", label: "Freedom to express creativity", category: "arts" },
      { value: "knowledge", label: "Understanding complex concepts", category: "science" },
      { value: "success", label: "Achieving financial success", category: "commerce" },
      { value: "innovation", label: "Creating innovative solutions", category: "technical" }
    ]
  }
];

export function AptitudeQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [results, setResults] = useState<Record<string, number>>({});

  const handleAnswer = (questionId: number, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResults();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateResults = () => {
    const categoryScores: Record<string, number> = {
      arts: 0,
      science: 0,
      commerce: 0,
      technical: 0
    };

    Object.entries(answers).forEach(([questionId, value]) => {
      const question = quizQuestions.find(q => q.id === parseInt(questionId));
      const option = question?.options.find(opt => opt.value === value);
      if (option) {
        categoryScores[option.category]++;
      }
    });

    setResults(categoryScores);
    setIsCompleted(true);
  };

  const getRecommendations = () => {
    const maxScore = Math.max(...Object.values(results));
    const topCategories = Object.entries(results)
      .filter(([_, score]) => score === maxScore)
      .map(([category, _]) => category);

    const recommendations: Record<string, any> = {
      arts: {
        stream: "Arts/Humanities",
        courses: ["B.A. English", "B.A. History", "B.A. Psychology", "B.F.A.", "B.A. Journalism"],
        careers: ["Content Writer", "Journalist", "Psychologist", "Teacher", "Civil Services"]
      },
      science: {
        stream: "Science",
        courses: ["B.Sc. Physics", "B.Sc. Chemistry", "B.Sc. Mathematics", "B.Sc. Biology", "B.Tech"],
        careers: ["Research Scientist", "Engineer", "Doctor", "Data Scientist", "Laboratory Technician"]
      },
      commerce: {
        stream: "Commerce",
        courses: ["B.Com", "BBA", "B.Com (Hons)", "BCA", "B.A. Economics"],
        careers: ["Chartered Accountant", "Business Analyst", "Manager", "Entrepreneur", "Banking Professional"]
      },
      technical: {
        stream: "Technical/Computer Science",
        courses: ["B.Tech CSE", "BCA", "B.Sc. IT", "B.Tech Electronics", "Diploma in Engineering"],
        careers: ["Software Developer", "System Administrator", "Cybersecurity Analyst", "AI Engineer", "Web Developer"]
      }
    };

    return topCategories.map(category => recommendations[category]);
  };

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  if (isCompleted) {
    const recommendations = getRecommendations();
    
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card className="border-green-200 bg-green-50 dark:bg-green-900/10">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <CheckCircle className="h-16 w-16 text-green-600" />
            </div>
            <CardTitle className="text-green-800 dark:text-green-200">Quiz Completed!</CardTitle>
            <CardDescription className="text-green-600 dark:text-green-300">
              Based on your responses, here are your personalized recommendations
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {recommendations.map((rec, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-lg border">
                <h3 className="text-indigo-800 dark:text-indigo-200 mb-4">Recommended Stream: {rec.stream}</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="mb-2">Suggested Courses:</h4>
                    <ul className="space-y-1">
                      {rec.courses.map((course: string, i: number) => (
                        <li key={i} className="text-sm text-gray-600 dark:text-gray-300">• {course}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="mb-2">Career Opportunities:</h4>
                    <ul className="space-y-1">
                      {rec.careers.map((career: string, i: number) => (
                        <li key={i} className="text-sm text-gray-600 dark:text-gray-300">• {career}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
            
            <div className="text-center pt-4">
              <Button 
                onClick={() => {
                  setCurrentQuestion(0);
                  setAnswers({});
                  setIsCompleted(false);
                  setResults({});
                }}
                variant="outline"
              >
                Retake Quiz
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentQ = quizQuestions[currentQuestion];

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2 mb-4">
            <Brain className="h-6 w-6 text-indigo-600" />
            <CardTitle>Aptitude Assessment</CardTitle>
          </div>
          <CardDescription>
            Question {currentQuestion + 1} of {quizQuestions.length}
          </CardDescription>
          <Progress value={progress} className="mt-2" />
        </CardHeader>
        <CardContent className="space-y-6">
          <h3 className="text-lg">{currentQ.question}</h3>
          
          <RadioGroup
            value={answers[currentQ.id] || ""}
            onValueChange={(value) => handleAnswer(currentQ.id, value)}
          >
            {currentQ.options.map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <RadioGroupItem value={option.value} id={option.value} />
                <Label htmlFor={option.value} className="flex-1 cursor-pointer">
                  {option.label}
                </Label>
              </div>
            ))}
          </RadioGroup>

          <div className="flex justify-between pt-4">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>
            
            <Button
              onClick={handleNext}
              disabled={!answers[currentQ.id]}
            >
              {currentQuestion === quizQuestions.length - 1 ? "Get Results" : "Next"}
              {currentQuestion !== quizQuestions.length - 1 && (
                <ChevronRight className="h-4 w-4 ml-2" />
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}