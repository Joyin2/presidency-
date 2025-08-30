"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Users, 
  BookOpen, 
  Award, 
  GraduationCap,
  Search,
  Filter,
  Mail,
  Phone
} from "lucide-react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Faculty } from "@/types";

const FacultiesPage: React.FC = () => {
  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [filteredFaculties, setFilteredFaculties] = useState<Faculty[]>([]);
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  // Sample faculty data (in production, this would come from Firestore)
  const sampleFaculties: Faculty[] = [
    {
      id: '1',
      name: 'Dr. Rajesh Kumar',
      designation: 'Senior Physics Teacher',
      subject: 'Physics',
      department: 'Science',
      qualification: 'Ph.D. in Physics, M.Sc. Physics',
      experience: 15,
      bio: 'Dr. Rajesh Kumar is a passionate educator with over 15 years of experience in teaching Physics. He has published numerous research papers and is known for his innovative teaching methods.',
      photo: '/faculty/dr-rajesh.jpg',
      email: 'rajesh.kumar@presidencyschool.edu.in',
      phone: '+91 9876543210',
      achievements: ['Best Teacher Award 2022', 'Research Excellence Award'],
      position: 'Senior Faculty',
      subjects: ['Physics Class 11', 'Physics Class 12'],
      image: '/faculty/dr-rajesh.jpg',
      joinDate: new Date('2010-06-15'),
      isActive: true,
      createdAt: new Date('2010-06-15'),
      updatedAt: new Date('2024-01-15')
    },
    {
      id: '2',
      name: 'Mrs. Priya Sharma',
      designation: 'Senior Mathematics Teacher',
      subject: 'Mathematics',
      department: 'Science',
      qualification: 'M.Sc. Mathematics, B.Ed.',
      experience: 12,
      bio: 'Mrs. Priya Sharma specializes in making complex mathematical concepts simple and engaging for students. She has helped numerous students excel in competitive examinations.',
      photo: '/faculty/priya-sharma.jpg',
      email: 'priya.sharma@presidencyschool.edu.in',
      phone: '+91 9876543211',
      achievements: ['Excellence in Teaching Award', 'Student Favorite Teacher 2023'],
      position: 'Senior Faculty',
      subjects: ['Mathematics Class 11', 'Mathematics Class 12'],
      image: '/faculty/priya-sharma.jpg',
      joinDate: new Date('2012-07-01'),
      isActive: true,
      createdAt: new Date('2012-07-01'),
      updatedAt: new Date('2024-01-15')
    },
    {
      id: '3',
      name: 'Mr. Amit Das',
      designation: 'Head of Commerce Department',
      subject: 'Accountancy',
      department: 'Commerce',
      qualification: 'M.Com, CA, B.Ed.',
      experience: 18,
      bio: 'Mr. Amit Das brings real-world business experience to the classroom. As a Chartered Accountant, he provides practical insights into commerce and accountancy.',
      photo: '/faculty/amit-das.jpg',
      email: 'amit.das@presidencyschool.edu.in',
      phone: '+91 9876543212',
      achievements: ['Outstanding Educator Award', 'Industry Excellence Recognition'],
      position: 'Senior Faculty',
      subjects: ['Accountancy Class 11', 'Accountancy Class 12'],
      image: '/faculty/amit-das.jpg',
      joinDate: new Date('2008-08-15'),
      isActive: true,
      createdAt: new Date('2008-08-15'),
      updatedAt: new Date('2024-01-15')
    },
    {
      id: '4',
      name: 'Dr. Meera Gupta',
      designation: 'Head of Humanities Department',
      subject: 'History',
      department: 'Humanities',
      qualification: 'Ph.D. in History, M.A. History',
      experience: 20,
      bio: 'Dr. Meera Gupta is a renowned historian and educator who brings historical events to life through her engaging storytelling and deep knowledge.',
      photo: '/faculty/meera-gupta.jpg',
      email: 'meera.gupta@presidencyschool.edu.in',
      phone: '+91 9876543213',
      achievements: ['Historical Research Award', 'Best Faculty Award 2021'],
      position: 'Senior Faculty',
      subjects: ['History Class 11', 'History Class 12'],
      image: '/faculty/meera-gupta.jpg',
      joinDate: new Date('2006-09-01'),
      isActive: true,
      createdAt: new Date('2006-09-01'),
      updatedAt: new Date('2024-01-15')
    },
    {
      id: '5',
      name: 'Mrs. Sunita Roy',
      designation: 'English Literature Teacher',
      subject: 'English',
      department: 'Languages',
      qualification: 'M.A. English Literature, B.Ed.',
      experience: 14,
      bio: 'Mrs. Sunita Roy is passionate about literature and language. She has guided many students to excel in creative writing and literary analysis.',
      photo: '/faculty/sunita-roy.jpg',
      email: 'sunita.roy@presidencyschool.edu.in',
      phone: '+91 9876543214',
      achievements: ['Literary Excellence Award', 'Creative Writing Mentor'],
      position: 'Senior Faculty',
      subjects: ['English Class 11', 'English Class 12'],
      image: '/faculty/sunita-roy.jpg',
      joinDate: new Date('2013-06-10'),
      isActive: true,
      createdAt: new Date('2013-06-10'),
      updatedAt: new Date('2024-01-15')
    },
    {
      id: '6',
      name: 'Mr. Ravi Patel',
      designation: 'Physical Education Teacher',
      subject: 'Physical Education',
      department: 'Sports',
      qualification: 'M.P.Ed, B.P.Ed',
      experience: 10,
      bio: 'Mr. Ravi Patel is a former state-level athlete who now dedicates his time to developing young sports talent and promoting physical fitness.',
      photo: '/faculty/ravi-patel.jpg',
      email: 'ravi.patel@presidencyschool.edu.in',
      phone: '+91 9876543215',
      achievements: ['Sports Excellence Award', 'State Level Coach Certification'],
      position: 'Senior Faculty',
      subjects: ['Physical Education Class 11', 'Physical Education Class 12'],
      image: '/faculty/ravi-patel.jpg',
      joinDate: new Date('2016-04-01'),
      isActive: true,
      createdAt: new Date('2016-04-01'),
      updatedAt: new Date('2024-01-15')
    }
  ];

  const departments = ['All', 'Science', 'Commerce', 'Humanities', 'Languages', 'Sports', 'Arts'];

  useEffect(() => {
    // In production, fetch from Firestore
    // For now, use sample data
    setFaculties(sampleFaculties);
    setFilteredFaculties(sampleFaculties);
    setLoading(false);
  }, []);

  useEffect(() => {
    let filtered = faculties;

    // Filter by department
    if (selectedDepartment !== 'All') {
      filtered = filtered.filter(faculty => faculty.department === selectedDepartment);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(faculty => 
        faculty.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faculty.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faculty.department.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredFaculties(filtered);
  }, [faculties, selectedDepartment, searchTerm]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#221179]"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#221179] to-[#1a0d5c] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Distinguished Faculty
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Meet our dedicated educators who inspire, guide, and shape the future leaders of tomorrow
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#221179] mb-6">
            Excellence in Education
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Our strength lies in our exceptional faculty members who bring years of experience, 
            passion for teaching, and commitment to student success. Each educator at Presidency 
            Senior Secondary School is carefully selected for their expertise, dedication, and 
            ability to inspire young minds.
          </p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search faculty by name, subject, or department..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#221179] focus:border-transparent"
              />
            </div>

            {/* Department Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-600" />
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#221179] focus:border-transparent"
              >
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Results count */}
          <div className="mt-4 text-gray-600">
            Showing {filteredFaculties.length} of {faculties.length} faculty members
          </div>
        </div>
      </section>

      {/* Faculty Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredFaculties.length === 0 ? (
            <div className="text-center py-12">
              <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No faculty members found
              </h3>
              <p className="text-gray-500">
                Try adjusting your search criteria or department filter.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredFaculties.map((faculty) => (
                <div key={faculty.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
                  {/* Faculty Image */}
                  <div className="relative h-64 bg-gray-200">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Users className="h-20 w-20 text-gray-400" />
                    </div>
                    {/* Department Badge */}
                    <div className="absolute top-4 right-4 bg-[#221179] text-white px-3 py-1 rounded-full text-sm">
                      {faculty.department}
                    </div>
                  </div>

                  {/* Faculty Info */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#221179] mb-2">
                      {faculty.name}
                    </h3>
                    <p className="text-[#FEDE00] font-semibold mb-1">
                      {faculty.designation}
                    </p>
                    <p className="text-gray-600 mb-3">
                      {faculty.subject}
                    </p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <GraduationCap className="h-4 w-4" />
                        <span>{faculty.qualification}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Award className="h-4 w-4" />
                        <span>{faculty.experience} experience</span>
                      </div>
                    </div>

                    <p className="text-gray-700 text-sm mb-4 line-clamp-3">
                      {faculty.bio}
                    </p>

                    {/* Contact Info */}
                    <div className="space-y-1 mb-4">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Mail className="h-4 w-4" />
                        <span className="truncate">{faculty.email}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Phone className="h-4 w-4" />
                        <span>{faculty.phone}</span>
                      </div>
                    </div>

                    {/* View Profile Button */}
                    <Link 
                      href={`/faculties/${faculty.id}`}
                      className="w-full bg-[#221179] text-white py-2 px-4 rounded-lg hover:bg-[#1a0d5c] transition-colors text-center block"
                    >
                      View Full Profile
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Departments Overview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#221179] mb-4">
              Our Departments
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive education across diverse academic disciplines
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.slice(1).map((dept, index) => {
              const deptFaculties = faculties.filter(f => f.department === dept);
              const icons = {
                Science: BookOpen,
                Commerce: GraduationCap,
                Humanities: Award,
                Languages: BookOpen,
                Sports: Award,
                Arts: BookOpen
              };
              const IconComponent = icons[dept as keyof typeof icons] || BookOpen;
              
              return (
                <div key={dept} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="bg-[#FEDE00] w-12 h-12 rounded-lg flex items-center justify-center">
                      <IconComponent className="h-6 w-6 text-[#221179]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-[#221179]">{dept}</h3>
                      <p className="text-gray-600">{deptFaculties.length} Faculty Members</p>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm">
                    Dedicated educators providing excellence in {dept.toLowerCase()} education.
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-[#221179] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Join Our Academic Community
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Experience world-class education with our exceptional faculty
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
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FacultiesPage;