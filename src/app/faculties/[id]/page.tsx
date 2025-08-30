"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { 
  ArrowLeft,
  Users, 
  BookOpen, 
  Award, 
  GraduationCap,
  Mail,
  Phone,
  Calendar
} from "lucide-react";
// Firebase imports removed as they're not used in this sample implementation
import { Faculty } from "@/types";

const FacultyDetailPage: React.FC = () => {
  const params = useParams();
  const facultyId = params.id as string;
  const [faculty, setFaculty] = useState<Faculty | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Sample faculty data (in production, this would come from Firestore)
  const sampleFaculties: Faculty[] = [
    {
      id: '1',
      name: 'Dr. Rajesh Kumar',
      designation: 'Head of Science Department',
      position: 'Head of Science Department',
      subject: 'Physics',
      subjects: ['Physics'],
      department: 'Science',
      qualification: 'Ph.D. in Physics, M.Sc. Physics',
      experience: 15,
      bio: 'Dr. Rajesh Kumar is a passionate educator with over 15 years of experience in teaching Physics. He has published numerous research papers in quantum mechanics and thermodynamics. His innovative teaching methods have helped thousands of students understand complex physics concepts with ease. He believes in making physics accessible and enjoyable for all students.',
      photo: '/faculty/dr-rajesh.jpg',
      image: '/faculty/dr-rajesh.jpg',
      email: 'rajesh.kumar@presidencyschool.edu.in',
      phone: '+91 9876543210',
      achievements: [
        'Best Teacher Award 2022',
        'Research Excellence Award 2021',
        'Outstanding Educator Recognition 2020',
        'Published 25+ research papers in international journals',
        'Guest lecturer at various universities'
      ],
      joinDate: new Date('2010-06-15'),
      isActive: true,
      createdAt: new Date('2010-06-15'),
      updatedAt: new Date('2024-01-15')
    },
    {
      id: '2',
      name: 'Mrs. Priya Sharma',
      designation: 'Senior Mathematics Teacher',
      position: 'Senior Teacher',
      subject: 'Mathematics',
      subjects: ['Mathematics', 'Statistics'],
      department: 'Science',
      qualification: 'M.Sc. Mathematics, B.Ed.',
      experience: 12,
      bio: 'Mrs. Priya Sharma specializes in making complex mathematical concepts simple and engaging for students. She has helped numerous students excel in competitive examinations including JEE and NEET. Her patient approach and innovative problem-solving techniques have made her one of the most beloved teachers at our school.',
      photo: '/faculty/priya-sharma.jpg',
      image: '/faculty/priya-sharma.jpg',
      email: 'priya.sharma@presidencyschool.edu.in',
      phone: '+91 9876543211',
      achievements: [
        'Excellence in Teaching Award 2023',
        'Student Favorite Teacher 2023',
        'Mathematics Olympiad Coach',
        '95% student success rate in SEBA board exams',
        'Developed innovative teaching modules'
      ],
      joinDate: new Date('2012-07-01'),
      isActive: true,
      createdAt: new Date('2012-07-01'),
      updatedAt: new Date('2024-01-15')
    },
    {
      id: '3',
      name: 'Mr. Amit Das',
      designation: 'Head of Commerce Department',
      position: 'Head of Commerce Department',
      subject: 'Accountancy',
      subjects: ['Accountancy', 'Business Studies'],
      department: 'Commerce',
      qualification: 'M.Com, CA, B.Ed.',
      experience: 18,
      bio: 'Mr. Amit Das brings real-world business experience to the classroom. As a Chartered Accountant with extensive industry experience, he provides practical insights into commerce and accountancy. His classes are known for their practical approach and real-world case studies that prepare students for both academic success and professional careers.',
      photo: '/faculty/amit-das.jpg',
      image: '/faculty/amit-das.jpg',
      email: 'amit.das@presidencyschool.edu.in',
      phone: '+91 9876543212',
      achievements: [
        'Outstanding Educator Award 2022',
        'Industry Excellence Recognition 2021',
        'Chartered Accountant of the Year 2020',
        'Published articles in financial journals',
        'Guest speaker at CA conferences'
      ],
      joinDate: new Date('2008-08-15'),
      isActive: true,
      createdAt: new Date('2008-08-15'),
      updatedAt: new Date('2024-01-15')
    },
    {
      id: '4',
      name: 'Dr. Meera Gupta',
      designation: 'Head of Humanities Department',
      position: 'Head of Humanities Department',
      subject: 'History',
      subjects: ['History', 'Political Science'],
      department: 'Humanities',
      qualification: 'Ph.D. in History, M.A. History',
      experience: 20,
      bio: 'Dr. Meera Gupta is a renowned historian and educator who brings historical events to life through her engaging storytelling and deep knowledge. Her research on Indian independence movement has been widely acclaimed. She has authored several books and articles on Indian history and is a frequent speaker at academic conferences.',
      photo: '/faculty/meera-gupta.jpg',
      image: '/faculty/meera-gupta.jpg',
      email: 'meera.gupta@presidencyschool.edu.in',
      phone: '+91 9876543213',
      achievements: [
        'Historical Research Award 2021',
        'Best Faculty Award 2021',
        'Published 3 books on Indian History',
        'Keynote speaker at 15+ conferences',
        'Historical Society Recognition'
      ],
      joinDate: new Date('2006-09-01'),
      isActive: true,
      createdAt: new Date('2006-09-01'),
      updatedAt: new Date('2024-01-15')
    },
    {
      id: '5',
      name: 'Mrs. Sunita Roy',
      designation: 'English Literature Teacher',
      position: 'Senior Teacher',
      subject: 'English',
      subjects: ['English Literature', 'English Language', 'Creative Writing'],
      department: 'Languages',
      qualification: 'M.A. English Literature, B.Ed.',
      experience: 14,
      bio: 'Mrs. Sunita Roy is passionate about literature and language. She has guided many students to excel in creative writing and literary analysis. Her classes are known for their interactive discussions and creative assignments that help students develop a deep appreciation for literature and improve their communication skills.',
      photo: '/faculty/sunita-roy.jpg',
      image: '/faculty/sunita-roy.jpg',
      email: 'sunita.roy@presidencyschool.edu.in',
      phone: '+91 9876543214',
      achievements: [
        'Literary Excellence Award 2022',
        'Creative Writing Mentor Award',
        'Published poetry collection',
        'Drama competition judge',
        'Student publication advisor'
      ],
      joinDate: new Date('2013-06-10'),
      isActive: true,
      createdAt: new Date('2013-06-10'),
      updatedAt: new Date('2024-01-15')
    },
    {
      id: '6',
      name: 'Mr. Ravi Patel',
      designation: 'Physical Education Teacher',
      position: 'Sports Coordinator',
      subject: 'Physical Education',
      subjects: ['Physical Education', 'Sports Training', 'Health Education'],
      department: 'Sports',
      qualification: 'M.P.Ed, B.P.Ed',
      experience: 10,
      bio: 'Mr. Ravi Patel is a former state-level athlete who now dedicates his time to developing young sports talent and promoting physical fitness. His training programs have produced several district and state-level champions. He believes in the holistic development of students through sports and physical activities.',
      photo: '/faculty/ravi-patel.jpg',
      image: '/faculty/ravi-patel.jpg',
      email: 'ravi.patel@presidencyschool.edu.in',
      phone: '+91 9876543215',
      achievements: [
        'Sports Excellence Award 2023',
        'State Level Coach Certification',
        'Former State Athletics Champion',
        'Trained 50+ district champions',
        'Sports Development Recognition'
      ],
      joinDate: new Date('2016-04-01'),
      isActive: true,
      createdAt: new Date('2016-04-01'),
      updatedAt: new Date('2024-01-15')
    }
  ];

  useEffect(() => {
    const fetchFaculty = async () => {
      try {
        setLoading(true);
        // In production, fetch from Firestore
        // const docRef = doc(db, 'faculties', facultyId);
        // const docSnap = await getDoc(docRef);
        
        // For now, use sample data
        const foundFaculty = sampleFaculties.find(f => f.id === facultyId);
        
        if (foundFaculty) {
          setFaculty(foundFaculty);
        } else {
          setError('Faculty member not found');
        }
      } catch (err) {
        setError('Error loading faculty information');
        console.error('Error fetching faculty:', err);
      } finally {
        setLoading(false);
      }
    };

    if (facultyId) {
      fetchFaculty();
    }
  }, [facultyId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#221179]"></div>
      </div>
    );
  }

  if (error || !faculty) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-600 mb-2">
            {error || 'Faculty Not Found'}
          </h2>
          <p className="text-gray-500 mb-6">
            The faculty member you&apos;re looking for doesn&apos;t exist or has been removed.
          </p>
          <Link 
            href="/faculties" 
            className="bg-[#221179] text-white px-6 py-3 rounded-lg hover:bg-[#1a0d5c] transition-colors inline-flex items-center space-x-2"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Faculty</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Back Navigation */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link 
            href="/faculties" 
            className="inline-flex items-center space-x-2 text-[#221179] hover:text-[#1a0d5c] transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Faculty Directory</span>
          </Link>
        </div>
      </div>

      {/* Faculty Profile Header */}
      <section className="py-16 bg-gradient-to-r from-[#221179] to-[#1a0d5c] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            {/* Faculty Image */}
            <div className="md:col-span-1">
              <div className="relative w-64 h-64 mx-auto bg-gray-200 rounded-full overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Users className="h-32 w-32 text-gray-400" />
                </div>
              </div>
            </div>

            {/* Faculty Info */}
            <div className="md:col-span-2 text-center md:text-left">
              <div className="bg-[#FEDE00] text-[#221179] px-3 py-1 rounded-full text-sm font-semibold inline-block mb-4">
                {faculty.department}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {faculty.name}
              </h1>
              <p className="text-xl md:text-2xl text-[#FEDE00] font-semibold mb-4">
                {faculty.designation}
              </p>
              <p className="text-lg text-gray-300 mb-6">
                {faculty.subject} • {faculty.experience} Experience
              </p>
              
              {/* Quick Contact */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={`mailto:${faculty.email}`}
                  className="bg-white text-[#221179] px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center space-x-2"
                >
                  <Mail className="h-5 w-5" />
                  <span>Email</span>
                </a>
                <a 
                  href={`tel:${faculty.phone}`}
                  className="border-2 border-white text-white px-6 py-3 rounded-lg hover:bg-white hover:text-[#221179] transition-colors inline-flex items-center space-x-2"
                >
                  <Phone className="h-5 w-5" />
                  <span>Call</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Faculty Details */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Biography */}
              <div>
                <h2 className="text-3xl font-bold text-[#221179] mb-6">
                  About {faculty.name.split(' ')[0]}
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {faculty.bio}
                </p>
              </div>



              {/* Achievements */}
              <div>
                <h3 className="text-2xl font-bold text-[#221179] mb-6">
                  Achievements & Recognition
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {faculty.achievements?.map((achievement, index) => (
                    <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                      <Award className="h-5 w-5 text-[#FEDE00] flex-shrink-0 mt-1" />
                      <p className="text-gray-800">{achievement}</p>
                    </div>
                  ))}
                </div>
              </div>


            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 p-6 rounded-xl space-y-8">
                {/* Quick Info */}
                <div>
                  <h3 className="text-xl font-bold text-[#221179] mb-4">
                    Quick Information
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <GraduationCap className="h-5 w-5 text-[#221179]" />
                      <div>
                        <p className="text-sm text-gray-600">Qualification</p>
                        <p className="font-medium">{faculty.qualification}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Calendar className="h-5 w-5 text-[#221179]" />
                      <div>
                        <p className="text-sm text-gray-600">Experience</p>
                        <p className="font-medium">{faculty.experience}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <BookOpen className="h-5 w-5 text-[#221179]" />
                      <div>
                        <p className="text-sm text-gray-600">Department</p>
                        <p className="font-medium">{faculty.department}</p>
                      </div>
                    </div>
                  </div>
                </div>





                {/* Contact */}
                <div>
                  <h3 className="text-xl font-bold text-[#221179] mb-4">
                    Contact Information
                  </h3>
                  <div className="space-y-3">
                    <a 
                      href={`mailto:${faculty.email}`}
                      className="flex items-center space-x-3 text-gray-700 hover:text-[#221179] transition-colors"
                    >
                      <Mail className="h-5 w-5" />
                      <span className="text-sm">{faculty.email}</span>
                    </a>
                    <a 
                      href={`tel:${faculty.phone}`}
                      className="flex items-center space-x-3 text-gray-700 hover:text-[#221179] transition-colors"
                    >
                      <Phone className="h-5 w-5" />
                      <span className="text-sm">{faculty.phone}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-[#221179] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Interested in Learning More?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Connect with our faculty and discover the excellence in education at Presidency
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/admission" 
              className="bg-[#FEDE00] text-[#221179] px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
            >
              Apply for Admission
            </Link>
            <Link 
              href="/contact" 
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#221179] transition-colors"
            >
              Schedule a Meeting
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FacultyDetailPage;