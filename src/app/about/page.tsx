'use client';

import React from 'react';
import Image from 'next/image';
import { 
  Target, 
  Eye, 
  Heart, 
  Award, 
  Users, 
  BookOpen, 
  Trophy, 
  Star,
  Calendar,
  MapPin,
  Phone,
  Mail,
  GraduationCap,
  Building,
  Microscope,
  Palette,
  Dumbbell
} from 'lucide-react';
import Link from 'next/link';

const AboutPage: React.FC = () => {
  const missionVisionValues = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To provide quality education that nurtures intellectual curiosity, develops critical thinking, and prepares students to become responsible global citizens who contribute positively to society.'
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'To be a leading educational institution that empowers students with knowledge, skills, and values necessary for success in an ever-changing world while maintaining our commitment to excellence.'
    },
    {
      icon: Heart,
      title: 'Our Values',
      description: 'Integrity, Excellence, Respect, Innovation, and Community. We believe in fostering an environment where every student can thrive academically, socially, and emotionally.'
    }
  ];

  const timelineEvents = [
    {
      year: '2017',
      title: 'Foundation',
      description: 'Presidency Senior Secondary School was established with a vision to provide quality education in Silchar, beginning our journey of educational excellence.'
    },
    {
      year: '2018',
      title: 'SEBA Affiliation',
      description: 'Successfully received affiliation from Secondary Education Board of Assam (SEBA) for classes I-XII, marking our commitment to standardized quality education.'
    },
    {
      year: '2019',
      title: 'Infrastructure Expansion',
      description: 'Added state-of-the-art science laboratories, modern computer lab, and expanded library facilities to enhance learning experiences.'
    },
    {
      year: '2020',
      title: 'Digital Transformation',
      description: 'Successfully transitioned to hybrid learning model during the pandemic, introducing smart classrooms and digital learning tools across all grades.'
    },
    {
      year: '2021',
      title: 'Sports Complex',
      description: 'Inaugurated comprehensive sports complex with indoor and outdoor facilities, promoting holistic development and physical fitness.'
    },
    {
      year: '2022',
      title: 'Academic Excellence',
      description: 'Achieved outstanding 98% SEBA board results and received recognition for innovative teaching methodologies and student-centered approach.'
    },
    {
      year: '2024',
      title: 'Excellence Award',
      description: 'Recognized as one of the top schools in Assam for academic excellence, innovation in education, and outstanding contribution to society.'
    }
  ];

  const achievements = [
    {
      icon: Trophy,
      title: '98% SEBA Board Results',
      description: 'Consistent excellent performance in SEBA Class X and XII examinations'
    },
    {
      icon: Award,
      title: 'State Recognition',
      description: 'Awarded "Best School in Assam" for academic excellence and innovation'
    },
    {
      icon: Star,
      title: '500+ Alumni Success',
      description: 'Our graduates excel in top universities and professional careers worldwide'
    },
    {
      icon: Users,
      title: 'Teacher Excellence',
      description: 'Faculty recognized with state and national teaching awards'
    }
  ];

  const facilities = [
    {
      icon: Microscope,
      title: 'Science Laboratories',
      description: 'Well-equipped Physics, Chemistry, and Biology labs with modern instruments'
    },
    {
      icon: BookOpen,
      title: 'Digital Library',
      description: 'Extensive collection of books, journals, and digital resources'
    },
    {
      icon: Building,
      title: 'Smart Classrooms',
      description: 'Interactive whiteboards and multimedia learning environments'
    },
    {
      icon: Dumbbell,
      title: 'Sports Complex',
      description: 'Indoor gymnasium, outdoor courts, and swimming pool'
    },
    {
      icon: Palette,
      title: 'Arts & Crafts Studio',
      description: 'Dedicated spaces for creative expression and artistic development'
    },
    {
      icon: GraduationCap,
      title: 'Auditorium',
      description: 'Modern auditorium for cultural events and academic presentations'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#221179] to-[#2d1a8a] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About Presidency Senior Secondary School
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Nurturing minds, building character, and shaping the leaders of tomorrow since 2017
          </p>
        </div>
      </section>

      {/* Mission, Vision & Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#221179] mb-4">
              Our Foundation
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide our educational philosophy
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {missionVisionValues.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div key={index} className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow">
                  <div className="bg-[#FEDE00] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <IconComponent className="h-8 w-8 text-[#221179]" />
                  </div>
                  <h3 className="text-2xl font-semibold text-[#221179] mb-4">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#221179] mb-4">
              Our Journey Through Time
            </h2>
            <p className="text-xl text-gray-600">
              Milestones that mark our commitment to educational excellence
            </p>
          </div>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-[#221179] h-full hidden md:block"></div>
            
            <div className="space-y-8">
              {timelineEvents.map((event, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'}`}>
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <Calendar className="h-5 w-5 text-[#221179]" />
                        <span className="text-2xl font-bold text-[#FEDE00] bg-[#221179] px-3 py-1 rounded">
                          {event.year}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-[#221179] mb-2">{event.title}</h3>
                      <p className="text-gray-600">{event.description}</p>
                    </div>
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="hidden md:block w-4 h-4 bg-[#FEDE00] border-4 border-[#221179] rounded-full relative z-10"></div>
                  
                  <div className="w-full md:w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#221179] mb-4">
              Principal's Message
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <div className="relative w-64 h-64 mx-auto md:mx-0 mb-6">
                <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center">
                  <Users className="h-24 w-24 text-gray-400" />
                </div>
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 bg-[#221179] text-white px-4 py-2 rounded-lg">
                  <p className="font-semibold">Dr. Priya Sharma</p>
                  <p className="text-sm text-gray-300">Principal</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="text-6xl text-[#FEDE00]">"</div>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Welcome to Presidency Senior Secondary School, where we believe that every child has the potential to achieve greatness. As the Principal of this esteemed institution, I am proud to lead a community dedicated to nurturing young minds and fostering a love for learning.
                </p>
                <p>
                  Our school stands as a beacon of educational excellence in Silchar, committed to providing a holistic education that goes beyond textbooks. We focus on developing critical thinking, creativity, and character in our students, preparing them not just for examinations, but for life itself.
                </p>
                <p>
                  With our experienced faculty, modern facilities, and innovative teaching methods, we create an environment where students can explore their interests, discover their talents, and build the confidence to pursue their dreams. Our commitment extends to instilling values of integrity, respect, and social responsibility in every student.
                </p>
                <p>
                  I invite you to join our school family and be part of our journey towards excellence. Together, we will shape the leaders of tomorrow.
                </p>
              </div>
              <div className="text-6xl text-[#FEDE00] text-right">"</div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#221179] mb-4">
              Our Achievements
            </h2>
            <p className="text-xl text-gray-600">
              Recognition of our commitment to educational excellence
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon;
              return (
                <div key={index} className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                  <div className="bg-[#FEDE00] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="h-8 w-8 text-[#221179]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#221179] mb-2">{achievement.title}</h3>
                  <p className="text-gray-600 text-sm">{achievement.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#221179] mb-4">
              World-Class Facilities
            </h2>
            <p className="text-xl text-gray-600">
              Modern infrastructure supporting comprehensive education
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility, index) => {
              const IconComponent = facility.icon;
              return (
                <div key={index} className="p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow">
                  <div className="bg-[#221179] w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <IconComponent className="h-6 w-6 text-[#FEDE00]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#221179] mb-3">{facility.title}</h3>
                  <p className="text-gray-600">{facility.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-[#221179] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Visit Our Campus
            </h2>
            <p className="text-xl text-gray-300">
              We welcome you to experience our educational environment firsthand
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-4">
              <div className="bg-[#FEDE00] w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <MapPin className="h-8 w-8 text-[#221179]" />
              </div>
              <h3 className="text-xl font-semibold">Address</h3>
              <p className="text-gray-300">
                Presidency Senior Secondary School<br />
                Silchar, Assam 788001<br />
                India
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="bg-[#FEDE00] w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Phone className="h-8 w-8 text-[#221179]" />
              </div>
              <h3 className="text-xl font-semibold">Phone</h3>
              <p className="text-gray-300">
                +91 3842 123456<br />
                +91 3842 123457
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="bg-[#FEDE00] w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Mail className="h-8 w-8 text-[#221179]" />
              </div>
              <h3 className="text-xl font-semibold">Email</h3>
              <p className="text-gray-300">
                info@presidencyschool.edu.in<br />
                admissions@presidencyschool.edu.in
              </p>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link 
              href="/contact" 
              className="bg-[#FEDE00] text-[#221179] px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors inline-flex items-center space-x-2"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;