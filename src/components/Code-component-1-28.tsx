import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { MapPin, Phone, Globe, Users, BookOpen, Star, Filter } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface College {
  id: number;
  name: string;
  location: string;
  type: "Government" | "Private";
  rating: number;
  established: number;
  courses: string[];
  facilities: string[];
  cutoff: string;
  fees: string;
  contact: {
    phone: string;
    website: string;
  };
  image: string;
}

const mockColleges: College[] = [
  {
    id: 1,
    name: "Government College Jammu",
    location: "Jammu, J&K",
    type: "Government",
    rating: 4.2,
    established: 1965,
    courses: ["B.A.", "B.Sc.", "B.Com", "B.C.A.", "M.A.", "M.Sc."],
    facilities: ["Library", "Hostel", "Computer Lab", "Sports Complex", "Cafeteria"],
    cutoff: "65% - 85%",
    fees: "₹15,000 - ₹25,000/year",
    contact: {
      phone: "+91-191-2545678",
      website: "www.gcjammu.ac.in"
    },
    image: "https://images.unsplash.com/photo-1536982679170-1b2277759c92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB1bml2ZXJzaXR5JTIwY2FtcHVzfGVufDF8fHx8MTc1NzM5MTM4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 2,
    name: "University of Kashmir",
    location: "Srinagar, J&K",
    type: "Government",
    rating: 4.5,
    established: 1948,
    courses: ["B.A.", "B.Sc.", "B.Tech", "B.E.", "MBA", "M.Tech", "Ph.D."],
    facilities: ["Central Library", "Hostels", "Medical Center", "Research Labs", "Auditorium"],
    cutoff: "70% - 90%",
    fees: "₹20,000 - ₹45,000/year",
    contact: {
      phone: "+91-194-2272596",
      website: "www.kashmiruniversity.net"
    },
    image: "https://images.unsplash.com/photo-1536982679170-1b2277759c92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB1bml2ZXJzaXR5JTIwY2FtcHVzfGVufDF8fHx8MTc1NzM5MTM4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  },
  {
    id: 3,
    name: "Government College for Women",
    location: "Srinagar, J&K",
    type: "Government",
    rating: 4.0,
    established: 1950,
    courses: ["B.A.", "B.Sc.", "B.Com", "M.A.", "M.Sc.", "M.Com"],
    facilities: ["Library", "Hostels", "Computer Lab", "Science Labs", "Career Counseling"],
    cutoff: "60% - 80%",
    fees: "₹12,000 - ₹22,000/year",
    contact: {
      phone: "+91-194-2502345",
      website: "www.gcwsrinagar.edu.in"
    },
    image: "https://images.unsplash.com/photo-1536982679170-1b2277759c92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB1bml2ZXJzaXR5JTIwY2FtcHVzfGVufDF8fHx8MTc1NzM5MTM4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  },
  {
    id: 4,
    name: "Government Degree College Baramulla",
    location: "Baramulla, J&K",
    type: "Government",
    rating: 3.8,
    established: 1972,
    courses: ["B.A.", "B.Sc.", "B.Com", "B.C.A.", "M.A."],
    facilities: ["Library", "Computer Lab", "Science Labs", "Playground", "Canteen"],
    cutoff: "55% - 75%",
    fees: "₹10,000 - ₹20,000/year",
    contact: {
      phone: "+91-194-2228901",
      website: "www.gdcbaramulla.edu.in"
    },
    image: "https://images.unsplash.com/photo-1536982679170-1b2277759c92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB1bml2ZXJzaXR5JTIwY2FtcHVzfGVufDF8fHx8MTc1NzM5MTM4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  },
  {
    id: 5,
    name: "Islamic University of Science & Technology",
    location: "Awantipora, J&K",
    type: "Government",
    rating: 4.3,
    established: 2005,
    courses: ["B.Tech", "B.E.", "MBA", "M.Tech", "Ph.D.", "Diploma"],
    facilities: ["Modern Labs", "Digital Library", "Hostels", "Research Centers", "Incubation Center"],
    cutoff: "75% - 95%",
    fees: "₹35,000 - ₹55,000/year",
    contact: {
      phone: "+91-194-2467500",
      website: "www.iust.ac.in"
    },
    image: "https://images.unsplash.com/photo-1536982679170-1b2277759c92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB1bml2ZXJzaXR5JTIwY2FtcHVzfGVufDF8fHx8MTc1NzM5MTM4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  }
];

export function CollegeDirectory() {
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("all");
  const [courseFilter, setCourseFilter] = useState("all");
  const [filteredColleges, setFilteredColleges] = useState(mockColleges);

  const handleSearch = () => {
    let filtered = mockColleges;

    if (searchTerm) {
      filtered = filtered.filter(college =>
        college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        college.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (locationFilter !== "all") {
      filtered = filtered.filter(college =>
        college.location.toLowerCase().includes(locationFilter.toLowerCase())
      );
    }

    if (courseFilter !== "all") {
      filtered = filtered.filter(college =>
        college.courses.some(course => 
          course.toLowerCase().includes(courseFilter.toLowerCase())
        )
      );
    }

    setFilteredColleges(filtered);
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-gray-900 dark:text-white mb-4">Government College Directory</h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Explore government colleges in Jammu & Kashmir with detailed information about courses, 
          facilities, and admission requirements.
        </p>
      </div>

      {/* Search and Filters */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Filter className="h-5 w-5" />
            <span>Search & Filter</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <Input
              placeholder="Search colleges..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="jammu">Jammu</SelectItem>
                <SelectItem value="srinagar">Srinagar</SelectItem>
                <SelectItem value="baramulla">Baramulla</SelectItem>
                <SelectItem value="awantipora">Awantipora</SelectItem>
              </SelectContent>
            </Select>
            <Select value={courseFilter} onValueChange={setCourseFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Course" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Courses</SelectItem>
                <SelectItem value="b.a">B.A.</SelectItem>
                <SelectItem value="b.sc">B.Sc.</SelectItem>
                <SelectItem value="b.com">B.Com</SelectItem>
                <SelectItem value="b.tech">B.Tech</SelectItem>
                <SelectItem value="mba">MBA</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={handleSearch}>Search</Button>
          </div>
        </CardContent>
      </Card>

      {/* College Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredColleges.map((college) => (
          <Card key={college.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-48">
              <ImageWithFallback
                src={college.image}
                alt={college.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4">
                <Badge variant="secondary" className="bg-white/90">
                  {college.type}
                </Badge>
              </div>
            </div>
            
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-indigo-800 dark:text-indigo-200 leading-tight">{college.name}</h3>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="text-sm text-gray-600 dark:text-gray-300">{college.rating}</span>
                </div>
              </div>
              
              <div className="flex items-center text-gray-600 dark:text-gray-300 mb-3">
                <MapPin className="h-4 w-4 mr-1" />
                <span className="text-sm">{college.location}</span>
              </div>

              <div className="space-y-3 mb-4">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Established: {college.established}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Cutoff: {college.cutoff}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Fees: {college.fees}</p>
                </div>

                <div>
                  <p className="text-sm mb-1">Courses Offered:</p>
                  <div className="flex flex-wrap gap-1">
                    {college.courses.slice(0, 4).map((course, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {course}
                      </Badge>
                    ))}
                    {college.courses.length > 4 && (
                      <Badge variant="outline" className="text-xs">
                        +{college.courses.length - 4} more
                      </Badge>
                    )}
                  </div>
                </div>

                <div>
                  <p className="text-sm mb-1">Facilities:</p>
                  <div className="flex flex-wrap gap-1">
                    {college.facilities.slice(0, 3).map((facility, index) => (
                      <span key={index} className="text-xs text-gray-500 dark:text-gray-400">
                        • {facility}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex space-x-2">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <Globe className="h-4 w-4 text-gray-400" />
                </div>
                <Button variant="outline" size="sm">
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredColleges.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-gray-500 dark:text-gray-400 mb-2">No colleges found</h3>
          <p className="text-gray-400 dark:text-gray-500">Try adjusting your search criteria</p>
        </div>
      )}
    </div>
  );
}