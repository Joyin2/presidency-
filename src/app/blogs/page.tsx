"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Calendar, 
  User, 
  Tag, 
  Search,
  Filter,
  Clock,
  Eye,
  Heart,
  ArrowRight,
  BookOpen,
  TrendingUp,
  MessageCircle
} from "lucide-react";
import { collection, getDocs, query, orderBy, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Blog } from "@/types";

const BlogsPage: React.FC = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [filteredBlogs, setFilteredBlogs] = useState<Blog[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [featuredBlog, setFeaturedBlog] = useState<Blog | null>(null);

  // Sample blog data (in production, this would come from Firestore)
  const sampleBlogs: Blog[] = [
    {
      id: '1',
      title: 'Celebrating Academic Excellence: Our Students Shine in SEBA Board Exams 2023',
    slug: 'celebrating-academic-excellence-seba-board-exams-2023',
    content: 'We are proud to announce that our students have achieved outstanding results in the 2023 SEBA board examinations. With a pass percentage of 98.5%, our school continues to maintain its reputation for academic excellence. This remarkable achievement is a testament to the hard work of our students, the dedication of our teachers, and the unwavering support of parents.',
    excerpt: 'Our students achieved an outstanding 98.5% pass rate in the 2023 SEBA board examinations, showcasing the school&apos;s commitment to academic excellence.',
      featuredImage: '/blogs/board-exams-2023.jpg',
      author: 'Dr. Priya Sharma',
      category: 'Academics',
      tags: ['SEBA Board Exams', 'Results', 'Academic Excellence', 'Students'],
      published: true,
      readTime: 5,
      views: 1250,
      createdAt: new Date('2023-12-15'),
      updatedAt: new Date('2023-12-15')
    },
    {
      id: '2',
      title: 'Annual Sports Day 2023: A Day of Athletic Excellence and Team Spirit',
      slug: 'annual-sports-day-2023-athletic-excellence',
      content: 'Our Annual Sports Day 2023 was a spectacular display of athletic prowess, sportsmanship, and team spirit. Students from all grades participated enthusiastically in various events including track and field, team sports, and fun activities. The event not only promoted physical fitness but also instilled values of fair play, perseverance, and healthy competition among our students.',
      excerpt: 'A spectacular celebration of athletics and sportsmanship as students showcased their talents in various sporting events.',
      featuredImage: '/blogs/sports-day-2023.jpg',
      author: 'Mr. Ravi Patel',
      category: 'Events',
      tags: ['Sports Day', 'Athletics', 'Team Spirit', 'Physical Education'],
      published: true,
      readTime: 4,
      views: 890,
      createdAt: new Date('2023-12-01'),
      updatedAt: new Date('2023-12-01')
    },
    {
      id: '3',
      title: 'Innovative Teaching Methods: Embracing Technology in Education',
      slug: 'innovative-teaching-methods-technology-education',
      content: 'In today\'s digital age, education is evolving rapidly. Our school has embraced innovative teaching methods that integrate technology seamlessly into the learning process. From interactive smart boards to virtual reality experiences, we are committed to providing our students with cutting-edge educational tools that enhance understanding and engagement.',
      excerpt: 'Exploring how modern technology and innovative teaching methods are transforming the educational experience for our students.',
      featuredImage: '/blogs/innovative-teaching.jpg',
      author: 'Mrs. Sunita Roy',
      category: 'Tips',
      tags: ['Technology', 'Innovation', 'Teaching Methods', 'Digital Learning'],
      published: true,
      readTime: 6,
      views: 1450,
      createdAt: new Date('2023-11-20'),
      updatedAt: new Date('2023-11-20')
    },
    {
      id: '4',
      title: 'Parent-Teacher Conference: Strengthening the Educational Partnership',
      slug: 'parent-teacher-conference-educational-partnership',
      content: 'Our recent Parent-Teacher Conference was a resounding success, bringing together educators and families to discuss student progress and development. These conferences play a crucial role in creating a collaborative environment where parents and teachers work together to support each child\'s academic and personal growth.',
      excerpt: 'Highlighting the importance of parent-teacher collaboration in fostering student success and development.',
      featuredImage: '/blogs/parent-teacher-conference.jpg',
      author: 'Mrs. Meera Gupta',
      category: 'Announcements',
      tags: ['Parent-Teacher Conference', 'Collaboration', 'Student Development', 'Communication'],
      published: true,
      readTime: 3,
      views: 720,
      createdAt: new Date('2023-11-10'),
      updatedAt: new Date('2023-11-10')
    },
    {
      id: '5',
      title: 'Science Exhibition 2023: Young Minds, Big Ideas',
      slug: 'science-exhibition-2023-young-minds-big-ideas',
      content: 'Our annual Science Exhibition showcased the incredible creativity and scientific thinking of our students. From innovative experiments to practical solutions for everyday problems, our young scientists demonstrated their understanding of scientific principles through hands-on projects and presentations.',
      excerpt: 'Students showcased their scientific creativity and innovation through exciting experiments and projects at our annual exhibition.',
      featuredImage: '/blogs/science-exhibition-2023.jpg',
      author: 'Dr. Rajesh Kumar',
      category: 'Events',
      tags: ['Science Exhibition', 'Innovation', 'STEM', 'Student Projects'],
      published: true,
      readTime: 4,
      views: 980,
      createdAt: new Date('2023-10-25'),
      updatedAt: new Date('2023-10-25')
    },
    {
      id: '6',
      title: 'Tips for Effective Study Habits: A Guide for Students and Parents',
      slug: 'tips-effective-study-habits-guide-students-parents',
      content: 'Developing effective study habits is crucial for academic success. This comprehensive guide provides practical tips and strategies that students can implement to improve their learning outcomes. From time management techniques to creating an optimal study environment, these proven methods will help students achieve their full potential.',
      excerpt: 'A comprehensive guide offering practical study tips and strategies to help students maximize their learning potential.',
      featuredImage: '/blogs/study-habits-guide.jpg',
      author: 'Mrs. Kavita Singh',
      category: 'Tips',
      tags: ['Study Tips', 'Academic Success', 'Time Management', 'Learning Strategies'],
      published: true,
      readTime: 7,
      views: 1680,
      createdAt: new Date('2023-10-15'),
      updatedAt: new Date('2023-10-15')
    }
  ];

  const categories = ['All', 'Events', 'Announcements', 'Tips', 'Academics'];

  useEffect(() => {
    // In production, fetch from Firestore
    // For now, use sample data
    setBlogs(sampleBlogs);
    setFilteredBlogs(sampleBlogs);
    setFeaturedBlog(sampleBlogs[0]); // Set first blog as featured
    setLoading(false);
  }, []);

  useEffect(() => {
    let filtered = blogs;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(blog => blog.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(blog => 
        blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blog.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blog.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    setFilteredBlogs(filtered);
  }, [blogs, selectedCategory, searchTerm]);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Events': return 'bg-blue-100 text-blue-800';
      case 'Announcements': return 'bg-green-100 text-green-800';
      case 'Tips': return 'bg-purple-100 text-purple-800';
      case 'Academics': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  };

  const getReadingTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = content.split(' ').length;
    const readingTime = Math.ceil(wordCount / wordsPerMinute);
    return `${readingTime} min read`;
  };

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
              School Blog
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Stay updated with the latest news, events, and insights from Presidency Senior Secondary School
            </p>
          </div>
        </div>
      </section>

      {/* Featured Blog */}
      {featuredBlog && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-[#221179] mb-4">
                Featured Article
              </h2>
              <p className="text-xl text-gray-600">
                Don't miss our latest highlight
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <div className="relative h-64 md:h-full bg-gray-200 flex items-center justify-center">
                    <BookOpen className="h-24 w-24 text-gray-400" />
                  </div>
                </div>
                <div className="md:w-1/2 p-8">
                  <div className="flex items-center space-x-2 mb-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getCategoryColor(featuredBlog.category)}`}>
                      {featuredBlog.category}
                    </span>
                    <span className="text-sm text-gray-500 flex items-center">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      Featured
                    </span>
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-bold text-[#221179] mb-4">
                    {featuredBlog.title}
                  </h3>
                  
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {featuredBlog.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>{featuredBlog.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(featuredBlog.createdAt)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{getReadingTime(featuredBlog.content)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <Link 
                    href={`/blogs/${featuredBlog.slug}`}
                    className="inline-flex items-center bg-[#221179] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1a0d5c] transition-colors"
                  >
                    Read Full Article
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Search and Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search articles by title, author, or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#221179] focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-600" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#221179] focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Results count */}
          <div className="mt-4 text-gray-600">
            Showing {filteredBlogs.length} of {blogs.length} articles
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredBlogs.length === 0 ? (
            <div className="text-center py-12">
              <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No articles found
              </h3>
              <p className="text-gray-500">
                Try adjusting your search criteria or category filter.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredBlogs.map((blog) => (
                <article 
                  key={blog.id} 
                  className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
                >
                  {/* Image */}
                  <div className="relative h-48 bg-gray-200 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <BookOpen className="h-16 w-16 text-gray-400" />
                    </div>
                    
                    {/* Category Badge */}
                    <div className="absolute top-3 left-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(blog.category)}`}>
                        {blog.category}
                      </span>
                    </div>
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300" />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#221179] mb-3 line-clamp-2 group-hover:text-[#1a0d5c] transition-colors">
                      <Link href={`/blogs/${blog.slug}`}>
                        {blog.title}
                      </Link>
                    </h3>
                    
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {blog.excerpt}
                    </p>
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {blog.tags.slice(0, 3).map((tag, index) => (
                        <span 
                          key={index}
                          className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                        >
                          <Tag className="h-3 w-3 mr-1" />
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    {/* Meta Info */}
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>{blog.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(blog.createdAt)}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1 text-sm text-gray-500">
                        <Clock className="h-4 w-4" />
                        <span>{getReadingTime(blog.content)}</span>
                      </div>
                      
                      <Link 
                        href={`/blogs/${blog.slug}`}
                        className="inline-flex items-center text-[#221179] font-semibold hover:text-[#1a0d5c] transition-colors"
                      >
                        Read More
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#221179] mb-4">
            Stay Updated
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Subscribe to our newsletter to receive the latest news and updates from our school
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#221179] focus:border-transparent"
            />
            <button className="bg-[#221179] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1a0d5c] transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-[#221179] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Join Our School Community
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Discover the opportunities and experiences that await at Presidency Senior Secondary School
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

export default BlogsPage;