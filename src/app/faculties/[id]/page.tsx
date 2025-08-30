'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { 
  ArrowLeft,
  Users, 
  BookOpen, 
  Award, 
  GraduationCap,
  Mail,
  Phone,
  Calendar,
  Star,
  MapPin,
  Clock
} from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Faculty } from '@/types';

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
      subject: 'Physics',
      department: 'Science',
      qualification: 'Ph.D. in Physics, M.Sc. Physics',
      experience: '15 years',
      bio: 'Dr. Rajesh Kumar is a passionate educator with over 15 years of experience in teaching Physics. He has published numerous research papers in quantum mechanics and thermodynamics. His innovative teaching methods have helped thousands of students understand complex physics concepts with ease. He believes in making physics accessible and enjoyable for all students.',
      imageUrl: '/faculty/dr-rajesh.jpg',
      email: 'rajesh.kumar@presidencyschool.edu.in',
      phone: '+91 9876543210',
      achievements: [
        'Best Teacher Award 2022',
        'Research Excellence Award 2021',
        'Outstanding Educator Recognition 2020',
        'Published 25+ research papers in international journals',
        'Guest lecturer at various universities'
      ],
      specializations: ['Quantum Physics', 'Thermodynamics', 'Optics', 'Nuclear Physics'],
      education: [
        'Ph.D. in Physics - Indian Institute of Science, Bangalore (2008)',
        'M.Sc. Physics - University of Delhi (2005)',
        'B.Sc. Physics (Hons) - St. Stephen\'s College, Delhi (2003)'
      ],
      courses: ['Physics Class 11', 'Physics Class 12', 'Advanced Physics Lab'],
      officeHours: 'Monday to Friday: 2:00 PM - 4:00 PM',
      researchInterests: [
        'Quantum Mechanics and Applications',
        'Renewable Energy Systems',
        'Physics Education Research',
        'Computational Physics'
      ]
    },
    {
      id: '2',
      name: 'Mrs. Priya Sharma',
      designation: 'Senior Mathematics Teacher',
      subject: 'Mathematics',
      department: 'Science',
      qualification: 'M.Sc. Mathematics, B.Ed.',
      experience: '12 years',
      bio: 'Mrs. Priya Sharma specializes in making complex mathematical concepts simple and engaging for students. She has helped numerous students excel in competitive examinations including JEE and NEET. Her patient approach and innovative problem-solving techniques have made her one of the most beloved teachers at our school.',
      imageUrl: '/faculty/priya-sharma.jpg',
      email: 'priya.sharma@presidencyschool.edu.in',
      phone: '+91 9876543211',
      achievements: [
        'Excellence in Teaching Award 2023',
        'Student Favorite Teacher 2023',
        'Mathematics Olympiad Coach',
        '95% student success rate in SEBA board exams',
        'Developed innovative teaching modules'
      ],
      specializations: ['Calculus', 'Algebra', 'Geometry', 'Statistics'],
      education: [
        'M.Sc. Mathematics - Gauhati University (2011)',
        'B.Ed. - Regional Institute of Education (2012)',
        'B.Sc. Mathematics (Hons) - Cotton University (2009)'
      ],
      courses: ['Mathematics Class 11', 'Mathematics Class 12', 'Applied Mathematics'],
      officeHours: 'Monday to Friday: 3:00 PM - 5:00 PM',
      researchInterests: [
        'Mathematics Education',
        'Problem-Based Learning',
        'Statistical Analysis',
        'Mathematical Modeling'
      ]
    },
    {
      id: '3',
      name: 'Mr. Amit Das',
      designation: 'Head of Commerce Department',
      subject: 'Accountancy',
      department: 'Commerce',
      qualification: 'M.Com, CA, B.Ed.',
      experience: '18 years',
      bio: 'Mr. Amit Das brings real-world business experience to the classroom. As a Chartered Accountant with extensive industry experience, he provides practical insights into commerce and accountancy. His classes are known for their practical approach and real-world case studies that prepare students for both academic success and professional careers.',
      imageUrl: '/faculty/amit-das.jpg',
      email: 'amit.das@presidencyschool.edu.in',
      phone: '+91 9876543212',
      achievements: [
        'Outstanding Educator Award 2022',
        'Industry Excellence Recognition 2021',
        'Chartered Accountant of the Year 2020',
        'Published articles in financial journals',
        'Guest speaker at CA conferences'
      ],
      specializations: ['Financial Accounting', 'Cost Accounting', 'Taxation', 'Auditing'],
      education: [
        'Chartered Accountancy - Institute of Chartered Accountants of India (2005)',
        'M.Com - University of Calcutta (2003)',
        'B.Ed. - Regional College of Education (2006)',
        'B.Com (Hons) - Presidency College, Kolkata (2001)'
      ],
      courses: ['Accountancy Class 11', 'Accountancy Class 12', 'Business Studies'],
      officeHours: 'Monday to Friday: 1:00 PM - 3:00 PM',
      researchInterests: [
        'Financial Management',
        'Corporate Governance',
        'Taxation Policies',
        'Business Education'
      ]
    },
    {
      id: '4',
      name: 'Dr. Meera Gupta',
      designation: 'Head of Humanities Department',
      subject: 'History',
      department: 'Humanities',
      qualification: 'Ph.D. in History, M.A. History',
      experience: '20 years',
      bio: 'Dr. Meera Gupta is a renowned historian and educator who brings historical events to life through her engaging storytelling and deep knowledge. Her research on Indian independence movement has been widely acclaimed. She has authored several books and articles on Indian history and is a frequent speaker at academic conferences.',
      imageUrl: '/faculty/meera-gupta.jpg',
      email: 'meera.gupta@presidencyschool.edu.in',
      phone: '+91 9876543213',
      achievements: [
        'Historical Research Award 2021',
        'Best Faculty Award 2021',
        'Published 3 books on Indian History',
        'Keynote speaker at 15+ conferences',
        'Historical Society Recognition'
      ],
      specializations: ['Ancient History', 'Medieval History', 'Modern History', 'Indian Independence Movement'],
      education: [
        'Ph.D. in History - Jawaharlal Nehru University (2003)',
        'M.A. History - University of Delhi (2000)',
        'B.A. History (Hons) - Lady Shri Ram College (1998)'
      ],
      courses: ['History Class 11', 'History Class 12', 'Political Science'],
      officeHours: 'Monday to Friday: 2:30 PM - 4:30 PM',
      researchInterests: [
        'Indian Independence Movement',
        'Social History of India',
        'Women in History',
        'Historical Methodology'
      ]
    },
    {
      id: '5',
      name: 'Mrs. Sunita Roy',
      designation: 'English Literature Teacher',
      subject: 'English',
      department: 'Languages',
      qualification: 'M.A. English Literature, B.Ed.',
      experience: '14 years',
      bio: 'Mrs. Sunita Roy is passionate about literature and language. She has guided many students to excel in creative writing and literary analysis. Her classes are known for their interactive discussions and creative assignments that help students develop a deep appreciation for literature and improve their communication skills.',
      imageUrl: '/faculty/sunita-roy.jpg',
      email: 'sunita.roy@presidencyschool.edu.in',
      phone: '+91 9876543214',
      achievements: [
        'Literary Excellence Award 2022',
        'Creative Writing Mentor Award',
        'Published poetry collection',
        'Drama competition judge',
        'Student publication advisor'
      ],
      specializations: ['Poetry', 'Drama', 'Creative Writing', 'Literary Criticism'],
      education: [
        'M.A. English Literature - University of Delhi (2009)',
        'B.Ed. - Jamia Millia Islamia (2010)',
        'B.A. English (Hons) - Miranda House, Delhi (2007)'
      ],
      courses: ['English Class 11', 'English Class 12', 'Creative Writing Workshop'],
      officeHours: 'Monday to Friday: 3:30 PM - 5:30 PM',
      researchInterests: [
        'Contemporary Literature',
        'Creative Writing Pedagogy',
        'Literary Criticism',
        'Language Acquisition'
      ]
    },
    {
      id: '6',
      name: 'Mr. Ravi Patel',
      designation: 'Physical Education Teacher',
      subject: 'Physical Education',
      department: 'Sports',
      qualification: 'M.P.Ed, B.P.Ed',
      experience: '10 years',
      bio: 'Mr. Ravi Patel is a former state-level athlete who now dedicates his time to developing young sports talent and promoting physical fitness. His training programs have produced several district and state-level champions. He believes in the holistic development of students through sports and physical activities.',
      imageUrl: '/faculty/ravi-patel.jpg',
      email: 'ravi.patel@presidencyschool.edu.in',
      phone: '+91 9876543215',
      achievements: [
        'Sports Excellence Award 2023',
        'State Level Coach Certification',
        'Former State Athletics Champion',
        'Trained 50+ district champions',
        'Sports Development Recognition'
      ],
      specializations: ['Athletics', 'Football', 'Basketball', 'Fitness Training'],
      education: [
        'M.P.Ed - Lakshmibai National Institute of Physical Education (2013)',
        'B.P.Ed - University of Pune (2011)',
        'B.A. Physical Education - Gujarat University (2009)'
      ],
      courses: ['Physical Education Class 11', 'Physical Education Class 12', 'Sports Training'],
      officeHours: 'Monday to Friday: 4:00 PM - 6:00 PM',
      researchInterests: [
        'Sports Psychology',
        'Athletic Performance',
        'Youth Fitness',
        'Sports Injury Prevention'
      ]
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
            The faculty member you're looking for doesn't exist or has been removed.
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

              {/* Education */}
              {faculty.education && (
                <div>
                  <h3 className="text-2xl font-bold text-[#221179] mb-6">
                    Education
                  </h3>
                  <div className="space-y-4">
                    {faculty.education.map((edu, index) => (
                      <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                        <div className="bg-[#FEDE00] w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                          <GraduationCap className="h-5 w-5 text-[#221179]" />
                        </div>
                        <div>
                          <p className="text-gray-800 font-medium">{edu}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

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

              {/* Research Interests */}
              {faculty.researchInterests && (
                <div>
                  <h3 className="text-2xl font-bold text-[#221179] mb-6">
                    Research Interests
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {faculty.researchInterests.map((interest, index) => (
                      <div key={index} className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg">
                        <BookOpen className="h-5 w-5 text-[#221179]" />
                        <p className="text-gray-800">{interest}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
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

                {/* Specializations */}
                <div>
                  <h3 className="text-xl font-bold text-[#221179] mb-4">
                    Specializations
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {faculty.specializations?.map((spec, index) => (
                      <span 
                        key={index}
                        className="bg-[#221179] text-white px-3 py-1 rounded-full text-sm"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Courses */}
                {faculty.courses && (
                  <div>
                    <h3 className="text-xl font-bold text-[#221179] mb-4">
                      Courses Taught
                    </h3>
                    <div className="space-y-2">
                      {faculty.courses.map((course, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <Star className="h-4 w-4 text-[#FEDE00]" />
                          <p className="text-gray-800">{course}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Office Hours */}
                {faculty.officeHours && (
                  <div>
                    <h3 className="text-xl font-bold text-[#221179] mb-4">
                      Office Hours
                    </h3>
                    <div className="flex items-start space-x-3">
                      <Clock className="h-5 w-5 text-[#221179] mt-1" />
                      <p className="text-gray-800">{faculty.officeHours}</p>
                    </div>
                  </div>
                )}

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