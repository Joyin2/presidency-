"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { 
  BookOpen, 
  Users, 
  Award, 
  Building, 
  ChevronRight, 
  Star,
  ArrowRight,
  Download
} from "lucide-react";

interface CounterProps {
  end: number;
  duration?: number;
  suffix?: string;
}

const Counter: React.FC<CounterProps> = ({ end, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <span>{count}{suffix}</span>;
};

export default function Home() {
  const stats = [
    { label: "Students", value: 1200, suffix: "+" },
    { label: "Teacher-Student Ratio", value: 15, suffix: ":1" },
    { label: "Years of Excellence", value: 25, suffix: "+" },
    { label: "SEBA Board Results", value: 95, suffix: "%" },
  ];

  const features = [
    {
      icon: BookOpen,
      title: "Academic Excellence",
      description: "Comprehensive curriculum from Class 1-12 with focus on conceptual learning and practical application."
    },
    {
      icon: Building,
      title: "Modern Facilities",
      description: "State-of-the-art laboratories, library, sports complex, and technology-enabled classrooms."
    },
    {
      icon: Users,
      title: "Experienced Faculty",
      description: "Dedicated and qualified teachers committed to nurturing each student&apos;s potential and growth."
    },
    {
      icon: Award,
      title: "Holistic Development",
      description: "Focus on sports, arts, cultural activities, and character building alongside academics."
    },
  ];

  const programs = [
    {
      title: "Primary (Class 1-5)",
      description: "Foundation building with play-based learning and fundamental concepts.",
      ages: "Ages 6-10"
    },
    {
      title: "Middle (Class 6-8)",
      description: "Skill development and subject specialization with hands-on activities.",
      ages: "Ages 11-13"
    },
    {
      title: "Secondary (Class 9-10)",
      description: "SEBA board exam preparation with comprehensive subject coverage.",
      ages: "Ages 14-15"
    },
    {
      title: "Senior Secondary (Class 11-12)",
      description: "Stream selection and career-focused education preparation.",
      ages: "Ages 16-17"
    },
  ];

  const testimonials = [
    {
      name: "Mrs. Priya Sharma",
      role: "Parent",
      content: "Presidency School has provided my daughter with excellent education and values. The teachers are caring and the facilities are outstanding.",
      rating: 5
    },
    {
      name: "Rahul Kumar",
      role: "Alumni",
      content: "The foundation I received at Presidency helped me excel in engineering. Grateful for the quality education and mentorship.",
      rating: 5
    },
    {
      name: "Dr. Anjali Das",
      role: "Parent",
      content: "The holistic approach to education here is remarkable. My son has grown not just academically but also as a confident individual.",
      rating: 5
    },
  ];

  const facultyHighlights = [
    {
      name: "Dr. Rajesh Gupta",
      subject: "Mathematics",
      experience: "15+ years",
      qualification: "Ph.D. Mathematics"
    },
    {
      name: "Mrs. Sunita Devi",
      subject: "English Literature",
      experience: "12+ years",
      qualification: "M.A. English"
    },
    {
      name: "Mr. Amit Singh",
      subject: "Physics",
      experience: "10+ years",
      qualification: "M.Sc. Physics"
    },
    {
      name: "Mrs. Kavita Sharma",
      subject: "Chemistry",
      experience: "8+ years",
      qualification: "M.Sc. Chemistry"
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative text-white overflow-hidden" style={{ height: "calc(100vh - 64px)" }}>
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#221179] via-[#2d1a8a] to-[#1a0d5c]">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 animate-pulse"></div>
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#FEDE00]/20 rounded-full blur-3xl animate-bounce" style={{ animationDuration: "6s" }}></div>
            <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl animate-bounce" style={{ animationDuration: "8s", animationDelay: "2s" }}></div>
          </div>
        </div>
        
        {/* Video Element (with fallback) */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          onError={(e) => {
            // Hide video on error and show animated background
            e.currentTarget.style.display = "none";
          }}
        >
          <source src="https://eqaukgllwqxtxmjopvka.supabase.co/storage/v1/object/public/hero/hero.mp4" type="video/mp4" />
        </video>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20"></div>
        
        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center z-10">
          <div className="text-center animate-fade-in w-full">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight drop-shadow-lg">
              Presidency Senior Secondary School
              <span className="block text-[#FEDE00] text-3xl md:text-5xl mt-2">
                Excellence from Class 1 to 12
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-100 max-w-3xl mx-auto drop-shadow-md">
              Nurturing young minds with quality education, modern facilities, and holistic development in the heart of Silchar.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/admission"
                className="btn-primary inline-flex items-center space-x-2 text-lg shadow-xl"
              >
                <span>Apply Now</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <button className="inline-flex items-center space-x-2 bg-[#FEDE00] text-[#221179] px-6 py-3 rounded-lg hover:bg-yellow-400 transition-all duration-200 font-semibold shadow-xl">
                <Download className="h-5 w-5" />
                <span>Download Prospectus</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-scale-in">
                <div className="text-4xl md:text-5xl font-bold text-[#221179] mb-2">
                  <Counter end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#221179] mb-4">
              Why Choose Presidency?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We are committed to providing exceptional education that prepares students for success in life.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="bg-white p-6 rounded-xl shadow-lg card-hover animate-slide-up">
                  <div className="bg-[#FEDE00] w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <IconComponent className="h-6 w-6 text-[#221179]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#221179] mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#221179] mb-4">
              Our Programs
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive education tailored for every stage of learning
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((program, index) => (
              <div key={index} className="bg-gradient-to-br from-[#221179] to-[#2d1a8a] text-white p-6 rounded-xl card-hover">
                <h3 className="text-xl font-semibold mb-2">{program.title}</h3>
                <p className="text-[#FEDE00] text-sm font-medium mb-3">{program.ages}</p>
                <p className="text-gray-200 text-sm mb-4">{program.description}</p>
                <Link href="/about#programs" className="inline-flex items-center text-[#FEDE00] hover:text-yellow-400 transition-colors">
                  <span className="text-sm font-medium">Learn More</span>
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Highlights */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#221179] mb-4">
              Meet Our Faculty
            </h2>
            <p className="text-xl text-gray-600">
              Experienced educators dedicated to student success
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {facultyHighlights.map((faculty, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg card-hover text-center">
                <div className="w-20 h-20 bg-[#221179] rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-[#221179] mb-1">{faculty.name}</h3>
                <p className="text-[#FEDE00] font-medium mb-1">{faculty.subject}</p>
                <p className="text-gray-600 text-sm mb-2">{faculty.qualification}</p>
                <p className="text-gray-500 text-sm">{faculty.experience}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/faculties" className="btn-secondary inline-flex items-center space-x-2">
              <span>View All Faculty</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#221179] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Our Community Says
            </h2>
            <p className="text-xl text-gray-300">
              Hear from parents, students, and alumni about their experience
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white bg-opacity-10 p-6 rounded-xl backdrop-blur-sm">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-[#FEDE00] fill-current" />
                  ))}
                </div>
                <p className="text-gray-200 mb-4 italic">&ldquo;{testimonial.content}&rdquo;</p>
                <div>
                  <p className="font-semibold text-[#FEDE00]">{testimonial.name}</p>
                  <p className="text-gray-300 text-sm">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#FEDE00]">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[#221179] mb-4">
            Ready to Join Our School Community?
          </h2>
          <p className="text-xl text-[#221179] mb-8">
            Take the first step towards your child&apos;s bright future. Apply now for admissions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/admission" className="btn-secondary inline-flex items-center space-x-2 text-lg">
              <span>Start Application</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/contact" className="bg-white text-[#221179] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center space-x-2">
              <span>Contact Us</span>
              <ChevronRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

