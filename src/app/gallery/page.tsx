'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  Camera, 
  Filter, 
  Search,
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
  MapPin,
  Users,
  Award,
  BookOpen,
  Palette,
  Dumbbell
} from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { GalleryItem } from '@/types';

const GalleryPage: React.FC = () => {
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<GalleryItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  // Sample gallery data (in production, this would come from Firestore)
  const sampleGalleryItems: GalleryItem[] = [
    {
      id: '1',
      title: 'Annual Sports Day 2023',
      description: 'Students participating in various athletic events during our annual sports day celebration.',
      imageUrl: '/gallery/sports-day-2023.jpg',
      category: 'Sports',
      date: '2023-12-15',
      location: 'School Sports Ground',
      photographer: 'Mr. Ravi Patel'
    },
    {
      id: '2',
      title: 'Science Exhibition',
      description: 'Students showcasing their innovative science projects and experiments.',
      imageUrl: '/gallery/science-exhibition.jpg',
      category: 'Academic',
      date: '2023-11-20',
      location: 'Science Laboratory',
      photographer: 'Dr. Rajesh Kumar'
    },
    {
      id: '3',
      title: 'Cultural Festival Performance',
      description: 'Traditional dance performance by our talented students during the annual cultural festival.',
      imageUrl: '/gallery/cultural-festival.jpg',
      category: 'Cultural',
      date: '2023-10-25',
      location: 'School Auditorium',
      photographer: 'Mrs. Sunita Roy'
    },
    {
      id: '4',
      title: 'Mathematics Olympiad Winners',
      description: 'Our proud students who won medals in the state-level mathematics olympiad.',
      imageUrl: '/gallery/math-olympiad.jpg',
      category: 'Academic',
      date: '2023-09-30',
      location: 'Principal Office',
      photographer: 'Mrs. Priya Sharma'
    },
    {
      id: '5',
      title: 'Art & Craft Workshop',
      description: 'Students creating beautiful artwork during our weekend art and craft workshop.',
      imageUrl: '/gallery/art-workshop.jpg',
      category: 'Cultural',
      date: '2023-11-05',
      location: 'Art Room',
      photographer: 'Ms. Kavita Singh'
    },
    {
      id: '6',
      title: 'Independence Day Celebration',
      description: 'Flag hoisting ceremony and patriotic performances on Independence Day.',
      imageUrl: '/gallery/independence-day.jpg',
      category: 'Events',
      date: '2023-08-15',
      location: 'School Courtyard',
      photographer: 'Mr. Amit Das'
    },
    {
      id: '7',
      title: 'Computer Lab Session',
      description: 'Students learning programming and computer skills in our modern computer laboratory.',
      imageUrl: '/gallery/computer-lab.jpg',
      category: 'Academic',
      date: '2023-10-10',
      location: 'Computer Laboratory',
      photographer: 'Mr. Suresh Gupta'
    },
    {
      id: '8',
      title: 'Basketball Championship',
      description: 'Inter-house basketball tournament final match with enthusiastic student participation.',
      imageUrl: '/gallery/basketball-championship.jpg',
      category: 'Sports',
      date: '2023-12-01',
      location: 'Basketball Court',
      photographer: 'Mr. Ravi Patel'
    },
    {
      id: '9',
      title: 'Library Reading Session',
      description: 'Students enjoying quiet reading time in our well-equipped school library.',
      imageUrl: '/gallery/library-session.jpg',
      category: 'Academic',
      date: '2023-11-15',
      location: 'School Library',
      photographer: 'Mrs. Meera Gupta'
    },
    {
      id: '10',
      title: 'Annual Prize Distribution',
      description: 'Recognizing and celebrating the achievements of our outstanding students.',
      imageUrl: '/gallery/prize-distribution.jpg',
      category: 'Events',
      date: '2023-12-20',
      location: 'School Auditorium',
      photographer: 'Dr. Priya Sharma'
    },
    {
      id: '11',
      title: 'Chemistry Laboratory Experiment',
      description: 'Students conducting hands-on chemistry experiments under expert supervision.',
      imageUrl: '/gallery/chemistry-lab.jpg',
      category: 'Academic',
      date: '2023-10-05',
      location: 'Chemistry Laboratory',
      photographer: 'Dr. Rajesh Kumar'
    },
    {
      id: '12',
      title: 'Music Concert',
      description: 'Melodious performances by our school choir and music club members.',
      imageUrl: '/gallery/music-concert.jpg',
      category: 'Cultural',
      date: '2023-11-30',
      location: 'School Auditorium',
      photographer: 'Mrs. Sunita Roy'
    }
  ];

  const categories = ['All', 'Academic', 'Sports', 'Cultural', 'Events'];

  useEffect(() => {
    // In production, fetch from Firestore
    // For now, use sample data
    setGalleryItems(sampleGalleryItems);
    setFilteredItems(sampleGalleryItems);
    setLoading(false);
  }, []);

  useEffect(() => {
    let filtered = galleryItems;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(item => 
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredItems(filtered);
  }, [galleryItems, selectedCategory, searchTerm]);

  const openLightbox = (item: GalleryItem) => {
    setSelectedImage(item);
    const index = filteredItems.findIndex(i => i.id === item.id);
    setCurrentImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    const newIndex = direction === 'prev' 
      ? (currentImageIndex - 1 + filteredItems.length) % filteredItems.length
      : (currentImageIndex + 1) % filteredItems.length;
    
    setCurrentImageIndex(newIndex);
    setSelectedImage(filteredItems[newIndex]);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Academic': return BookOpen;
      case 'Sports': return Dumbbell;
      case 'Cultural': return Palette;
      case 'Events': return Award;
      default: return Camera;
    }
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
              School Gallery
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Capturing moments of learning, growth, and celebration at Presidency Senior Secondary School
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#221179] mb-6">
            Memories That Last a Lifetime
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Our gallery showcases the vibrant life at Presidency Senior Secondary School. From academic 
            achievements and sporting triumphs to cultural celebrations and special events, these images 
            tell the story of our dynamic school community and the memorable experiences that shape our students.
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
                placeholder="Search photos by title, description, or category..."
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
            Showing {filteredItems.length} of {galleryItems.length} photos
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredItems.length === 0 ? (
            <div className="text-center py-12">
              <Camera className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No photos found
              </h3>
              <p className="text-gray-500">
                Try adjusting your search criteria or category filter.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredItems.map((item) => {
                const CategoryIcon = getCategoryIcon(item.category);
                return (
                  <div 
                    key={item.id} 
                    className="group cursor-pointer bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
                    onClick={() => openLightbox(item)}
                  >
                    {/* Image */}
                    <div className="relative aspect-square bg-gray-200 overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Camera className="h-16 w-16 text-gray-400" />
                      </div>
                      
                      {/* Category Badge */}
                      <div className="absolute top-3 left-3 bg-[#221179] text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center space-x-1">
                        <CategoryIcon className="h-3 w-3" />
                        <span>{item.category}</span>
                      </div>
                      
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="bg-white text-[#221179] p-3 rounded-full">
                            <Camera className="h-6 w-6" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4">
                      <h3 className="text-lg font-semibold text-[#221179] mb-2 line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {item.description}
                      </p>
                      
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2 text-xs text-gray-500">
                          <Calendar className="h-3 w-3" />
                          <span>{new Date(item.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-xs text-gray-500">
                          <MapPin className="h-3 w-3" />
                          <span>{item.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Category Overview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#221179] mb-4">
              Explore by Category
            </h2>
            <p className="text-xl text-gray-600">
              Discover different aspects of school life through our organized photo collections
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.slice(1).map((category) => {
              const categoryItems = galleryItems.filter(item => item.category === category);
              const CategoryIcon = getCategoryIcon(category);
              
              return (
                <div 
                  key={category} 
                  className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer group"
                  onClick={() => setSelectedCategory(category)}
                >
                  <div className="text-center">
                    <div className="bg-[#FEDE00] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <CategoryIcon className="h-8 w-8 text-[#221179]" />
                    </div>
                    <h3 className="text-xl font-semibold text-[#221179] mb-2">{category}</h3>
                    <p className="text-gray-600 mb-4">{categoryItems.length} Photos</p>
                    <div className="text-sm text-gray-500">
                      Click to view {category.toLowerCase()} photos
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full">
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 bg-white text-black p-2 rounded-full hover:bg-gray-200 transition-colors z-10"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Navigation Buttons */}
            {filteredItems.length > 1 && (
              <>
                <button
                  onClick={() => navigateImage('prev')}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white text-black p-2 rounded-full hover:bg-gray-200 transition-colors"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  onClick={() => navigateImage('next')}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white text-black p-2 rounded-full hover:bg-gray-200 transition-colors"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            {/* Image */}
            <div className="bg-white rounded-lg overflow-hidden">
              <div className="relative aspect-video bg-gray-200 flex items-center justify-center">
                <Camera className="h-24 w-24 text-gray-400" />
              </div>
              
              {/* Image Details */}
              <div className="p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <span className="bg-[#221179] text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {selectedImage.category}
                  </span>
                  <span className="text-gray-500 text-sm">
                    {currentImageIndex + 1} of {filteredItems.length}
                  </span>
                </div>
                
                <h2 className="text-2xl font-bold text-[#221179] mb-3">
                  {selectedImage.title}
                </h2>
                <p className="text-gray-700 mb-4">
                  {selectedImage.description}
                </p>
                
                <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(selectedImage.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4" />
                    <span>{selectedImage.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4" />
                    <span>{selectedImage.photographer}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Call to Action */}
      <section className="py-16 bg-[#221179] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Be Part of Our Story
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join our vibrant school community and create your own memorable moments
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-[#FEDE00] text-[#221179] px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors">
              Apply for Admission
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#221179] transition-colors">
              Schedule a Visit
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GalleryPage;