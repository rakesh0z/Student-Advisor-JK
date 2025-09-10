import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Calendar, Bell, Clock, MapPin, AlertCircle, CheckCircle2, ExternalLink } from "lucide-react";

interface TimelineEvent {
  id: number;
  title: string;
  description: string;
  date: string;
  deadline: string;
  type: "admission" | "exam" | "scholarship" | "counseling";
  status: "upcoming" | "active" | "completed" | "missed";
  institution?: string;
  location?: string;
  link?: string;
  priority: "high" | "medium" | "low";
}

const mockEvents: TimelineEvent[] = [
  {
    id: 1,
    title: "Kashmir University Admission Forms",
    description: "Online application forms for undergraduate courses",
    date: "2025-03-15",
    deadline: "2025-04-15",
    type: "admission",
    status: "upcoming",
    institution: "University of Kashmir",
    location: "Srinagar, J&K",
    link: "www.kashmiruniversity.net",
    priority: "high"
  },
  {
    id: 2,
    title: "JEE Mains Registration",
    description: "Joint Entrance Examination for engineering courses",
    date: "2025-02-20",
    deadline: "2025-03-20",
    type: "exam",
    status: "active",
    institution: "NTA",
    location: "Online",
    link: "jeemain.nta.nic.in",
    priority: "high"
  },
  {
    id: 3,
    title: "Merit Scholarship Application",
    description: "State government scholarship for meritorious students",
    date: "2025-04-01",
    deadline: "2025-05-01",
    type: "scholarship",
    status: "upcoming",
    institution: "J&K Government",
    location: "All Districts",
    priority: "medium"
  },
  {
    id: 4,
    title: "CUET Registration",
    description: "Common University Entrance Test for central universities",
    date: "2025-03-01",
    deadline: "2025-03-31",
    type: "exam",
    status: "upcoming",
    institution: "NTA",
    location: "Online",
    link: "cuet.samarth.ac.in",
    priority: "high"
  },
  {
    id: 5,
    title: "Government College Counseling",
    description: "Centralized counseling for government college admissions",
    date: "2025-06-15",
    deadline: "2025-07-15",
    type: "counseling",
    status: "upcoming",
    institution: "J&K BOPEE",
    location: "Jammu/Srinagar",
    priority: "high"
  },
  {
    id: 6,
    title: "Class 12 Board Results",
    description: "JKBOSE Class 12 examination results declaration",
    date: "2025-05-20",
    deadline: "2025-05-20",
    type: "exam",
    status: "completed",
    institution: "JKBOSE",
    location: "J&K",
    priority: "high"
  }
];

export function TimelineTracker() {
  const [filter, setFilter] = useState<string>("all");
  const [filteredEvents, setFilteredEvents] = useState(mockEvents);

  const handleFilter = (type: string) => {
    setFilter(type);
    if (type === "all") {
      setFilteredEvents(mockEvents);
    } else {
      setFilteredEvents(mockEvents.filter(event => event.type === type));
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "upcoming":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300";
      case "active":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300";
      case "completed":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300";
      case "missed":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "border-l-red-500";
      case "medium":
        return "border-l-yellow-500";
      case "low":
        return "border-l-green-500";
      default:
        return "border-l-gray-500";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "upcoming":
        return <Clock className="h-4 w-4 text-blue-600" />;
      case "active":
        return <AlertCircle className="h-4 w-4 text-green-600" />;
      case "completed":
        return <CheckCircle2 className="h-4 w-4 text-gray-600" />;
      case "missed":
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      default:
        return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const getDaysRemaining = (deadline: string) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-gray-900 dark:text-white mb-4">Academic Timeline Tracker</h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Stay updated with important dates for admissions, examinations, scholarships, and counseling sessions. 
          Never miss a deadline with our comprehensive timeline tracker.
        </p>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-6 justify-center">
        <Button
          variant={filter === "all" ? "default" : "outline"}
          onClick={() => handleFilter("all")}
          className="flex items-center space-x-2"
        >
          <Calendar className="h-4 w-4" />
          <span>All Events</span>
        </Button>
        <Button
          variant={filter === "admission" ? "default" : "outline"}
          onClick={() => handleFilter("admission")}
        >
          Admissions
        </Button>
        <Button
          variant={filter === "exam" ? "default" : "outline"}
          onClick={() => handleFilter("exam")}
        >
          Examinations
        </Button>
        <Button
          variant={filter === "scholarship" ? "default" : "outline"}
          onClick={() => handleFilter("scholarship")}
        >
          Scholarships
        </Button>
        <Button
          variant={filter === "counseling" ? "default" : "outline"}
          onClick={() => handleFilter("counseling")}
        >
          Counseling
        </Button>
      </div>

      {/* Active/Urgent Events */}
      <div className="mb-8">
        <h3 className="mb-4 flex items-center space-x-2">
          <Bell className="h-5 w-5 text-orange-600" />
          <span>Urgent Actions Required</span>
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredEvents
            .filter(event => event.status === "active" || (event.status === "upcoming" && getDaysRemaining(event.deadline) <= 15))
            .map((event) => (
              <Card key={event.id} className={`border-l-4 ${getPriorityColor(event.priority)} bg-orange-50 dark:bg-orange-900/10`}>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-orange-800 dark:text-orange-200 leading-tight">{event.title}</h4>
                    {getStatusIcon(event.status)}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{event.description}</p>
                  <div className="flex justify-between items-center">
                    <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300">
                      {getDaysRemaining(event.deadline)} days left
                    </Badge>
                    <span className="text-xs text-gray-500">Deadline: {formatDate(event.deadline)}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>
      </div>

      {/* Timeline View */}
      <div className="space-y-4">
        <h3 className="mb-4">Complete Timeline</h3>
        {filteredEvents
          .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
          .map((event, index) => (
            <Card key={event.id} className={`border-l-4 ${getPriorityColor(event.priority)}`}>
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(event.status)}
                      <h4 className="text-gray-900 dark:text-white">{event.title}</h4>
                      <Badge className={getStatusColor(event.status)}>
                        {event.status}
                      </Badge>
                      <Badge variant="outline" className="capitalize">
                        {event.type}
                      </Badge>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-300 mb-3">{event.description}</p>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
                      {event.institution && (
                        <span className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3" />
                          <span>{event.institution}</span>
                        </span>
                      )}
                      {event.location && (
                        <span className="flex items-center space-x-1">
                          <MapPin className="h-3 w-3" />
                          <span>{event.location}</span>
                        </span>
                      )}
                      {event.link && (
                        <a href={`https://${event.link}`} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1 text-blue-600 hover:text-blue-800">
                          <ExternalLink className="h-3 w-3" />
                          <span>Visit Website</span>
                        </a>
                      )}
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-lg text-gray-900 dark:text-white">
                      {formatDate(event.date)}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      Deadline: {formatDate(event.deadline)}
                    </div>
                    {event.status === "upcoming" && (
                      <div className="text-sm mt-1">
                        {getDaysRemaining(event.deadline) > 0 ? (
                          <span className="text-blue-600">{getDaysRemaining(event.deadline)} days remaining</span>
                        ) : (
                          <span className="text-red-600">Deadline passed</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
      </div>

      {filteredEvents.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-gray-500 dark:text-gray-400 mb-2">No events found</h3>
          <p className="text-gray-400 dark:text-gray-500">Try selecting a different filter</p>
        </div>
      )}
    </div>
  );
}