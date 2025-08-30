'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Download,
  Image as ImageIcon,
  Calendar,
  MapPin,
  Tag,
  ChevronDown,
  X,
  Camera
} from 'lucide-react';
import { 
  collection, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc, 
  addDoc,
  query, 
  orderBy,
  Timestamp
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { GalleryItem } from '@/types';

interface GalleryFormData {
  title: string;
  description: string;
  imageUrl: string;
  category: 'Academic' | 'Sports' | 'Cultural' | 'Events';
  date: string;
  location: string;
  photographer: string;
  tags: string[];
  isPublished: boolean;
}

const AdminGallery: React.FC = () => {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [filteredGallery, setFilteredGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit' | 'view'>('add');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [formData, setFormData] = useState<GalleryFormData>({
    title: '',
    description: '',
    imageUrl: '',
    category: 'Events',
    date: '',
    location: '',
    photographer: '',
    tags: [],
    isPublished: true
  });
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [tagInput, setTagInput] = useState('');
  const [showImageModal, setShowImageModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string>('');

  const categories = [
    'Events',
    'Sports',
    'Academic',
    'Cultural',
    'Graduation',
    'Campus',
    'Awards',
    'Facilities',
    'Students',
    'Faculty'
  ];

  useEffect(() => {
    fetchGallery();
  }, []);

  useEffect(() => {
    filterGallery();
  }, [gallery, searchTerm, categoryFilter, statusFilter]);

  const fetchGallery = async () => {
    try {
      setLoading(true);
      const q = query(collection(db, 'gallery'), orderBy('uploadedAt', 'desc'));
      const querySnapshot = await getDocs(q);
      
      const galleryData: GalleryItem[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        galleryData.push({
          id: doc.id,
          ...data,
          date: data.date?.toDate() || new Date(),
          uploadedAt: data.uploadedAt?.toDate() || new Date()
        } as GalleryItem);
      });
      
      setGallery(galleryData);
    } catch (error) {
      console.error('Error fetching gallery:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterGallery = () => {
    let filtered = gallery;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(item => 
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.photographer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.tags || []).some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Category filter
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(item => item.category === categoryFilter);
    }

    // Status filter
    if (statusFilter !== 'all') {
      if (statusFilter === 'published') {
        filtered = filtered.filter(item => item.isPublished);
      } else if (statusFilter === 'draft') {
        filtered = filtered.filter(item => !item.isPublished);
      }
    }

    setFilteredGallery(filtered);
  };

  const openModal = (mode: 'add' | 'edit' | 'view', item?: GalleryItem) => {
    setModalMode(mode);
    if (item) {
      setSelectedItem(item);
      setFormData({
        title: item.title,
        description: item.description,
        imageUrl: item.imageUrl,
        category: item.category,
        date: item.date,
        location: item.location,
        photographer: item.photographer,
        tags: item.tags || [],
        isPublished: item.isPublished ?? true
      });
    } else {
      setSelectedItem(null);
      setFormData({
        title: '',
        description: '',
        imageUrl: '',
        category: 'Events',
        date: '',
        location: '',
        photographer: '',
        tags: [],
        isPublished: true
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedItem(null);
    setTagInput('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      setActionLoading('submit');
      
      const galleryData = {
        ...formData,
        date: Timestamp.fromDate(new Date(formData.date)),
        updatedAt: Timestamp.now()
      };

      if (modalMode === 'add') {
        const docRef = await addDoc(collection(db, 'gallery'), {
          ...galleryData,
          uploadedAt: Timestamp.now(),
          uploadedBy: 'admin' // In a real app, this would be the current user
        });
        
        const newItem: GalleryItem = {
          id: docRef.id,
          ...formData,
          uploadedAt: new Date(),
          uploadedBy: 'admin'
        };
        
        setGallery(prev => [newItem, ...prev]);
      } else if (modalMode === 'edit' && selectedItem) {
        await updateDoc(doc(db, 'gallery', selectedItem.id!), galleryData);
        
        setGallery(prev => 
          prev.map(item => 
            item.id === selectedItem.id 
              ? { ...item, ...formData }
              : item
          )
        );
      }
      
      closeModal();
    } catch (error) {
      console.error('Error saving gallery item:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const deleteItem = async (id: string) => {
    if (!confirm('Are you sure you want to delete this gallery item? This action cannot be undone.')) {
      return;
    }

    try {
      setActionLoading(id);
      await deleteDoc(doc(db, 'gallery', id));
      setGallery(prev => prev.filter(item => item.id !== id));
    } catch (error) {
      console.error('Error deleting gallery item:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const togglePublishStatus = async (id: string, currentStatus: boolean) => {
    try {
      setActionLoading(id);
      await updateDoc(doc(db, 'gallery', id), {
        isPublished: !currentStatus,
        updatedAt: Timestamp.now()
      });
      
      setGallery(prev => 
        prev.map(item => 
          item.id === id 
            ? { ...item, isPublished: !currentStatus }
            : item
        )
      );
    } catch (error) {
      console.error('Error updating publish status:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const addTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
      setTagInput('');
    }
  };

  const removeTag = (tag: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(t => t !== tag)
    }));
  };

  const exportGallery = () => {
    const csvContent = [
      ['Title', 'Description', 'Category', 'Location', 'Photographer', 'Date', 'Tags', 'Status', 'Upload Date'].join(','),
      ...filteredGallery.map(item => [
        `"${item.title}"`,
        `"${item.description}"`,
        item.category,
        `"${item.location}"`,
        `"${item.photographer}"`,
        item.date,
        `"${(item.tags || []).join(', ')}"`,
        item.isPublished ? 'Published' : 'Draft',
        item.uploadedAt?.toLocaleDateString() || 'N/A'
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gallery_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const openImageModal = (imageUrl: string) => {
    setSelectedImage(imageUrl);
    setShowImageModal(true);
  };

  const publishedItems = gallery.filter(item => item.isPublished).length;
  const draftItems = gallery.filter(item => !item.isPublished).length;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#221179]"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gallery Management</h1>
          <p className="mt-2 text-gray-600">
            Manage gallery images and media content
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button
            onClick={exportGallery}
            className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors flex items-center space-x-2"
          >
            <Download className="h-4 w-4" />
            <span>Export</span>
          </button>
          <button
            onClick={() => openModal('add')}
            className="bg-[#221179] text-white px-4 py-2 rounded-lg hover:bg-[#1a0d5c] transition-colors flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Add Image</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <ImageIcon className="h-8 w-8 text-blue-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">Total Images</p>
              <p className="text-2xl font-bold text-gray-900">{gallery.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <Eye className="h-8 w-8 text-green-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">Published</p>
              <p className="text-2xl font-bold text-gray-900">{publishedItems}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <Edit className="h-8 w-8 text-yellow-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">Drafts</p>
              <p className="text-2xl font-bold text-gray-900">{draftItems}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <Tag className="h-8 w-8 text-purple-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">Categories</p>
              <p className="text-2xl font-bold text-gray-900">{new Set(gallery.map(item => item.category)).size}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search gallery..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent appearance-none"
            >
              <option value="all">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent appearance-none"
            >
              <option value="all">All Status</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-center md:justify-start">
            <span className="text-sm text-gray-600">
              {filteredGallery.length} of {gallery.length} images
            </span>
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        {filteredGallery.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredGallery.map((item) => (
              <div key={item.id} className="group relative bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-w-16 aspect-h-12 relative">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    width={400}
                    height={192}
                    className="w-full h-48 object-cover cursor-pointer"
                    onClick={() => openImageModal(item.imageUrl)}
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity flex space-x-2">
                      <button
                        onClick={() => openImageModal(item.imageUrl)}
                        className="bg-white text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors"
                        title="View image"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => openModal('edit', item)}
                        className="bg-white text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors"
                        title="Edit image"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => deleteItem(item.id!)}
                        disabled={actionLoading === item.id}
                        className="bg-white text-red-600 p-2 rounded-full hover:bg-red-50 transition-colors disabled:opacity-50"
                        title="Delete image"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  
                  {/* Status Badge */}
                  <div className="absolute top-2 right-2">
                    <button
                      onClick={() => togglePublishStatus(item.id!, item.isPublished ?? true)}
                      disabled={actionLoading === item.id}
                      className={`px-2 py-1 rounded-full text-xs font-medium transition-colors disabled:opacity-50 ${
                        item.isPublished
                          ? 'bg-green-100 text-green-800 hover:bg-green-200'
                          : 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                      }`}
                    >
                      {item.isPublished ? 'Published' : 'Draft'}
                    </button>
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className="font-medium text-gray-900 mb-1 line-clamp-1">{item.title}</h3>
                  <p className="text-sm text-gray-600 mb-2 line-clamp-2">{item.description}</p>
                  
                  <div className="space-y-1 text-xs text-gray-500">
                    <div className="flex items-center">
                      <Tag className="h-3 w-3 mr-1" />
                      <span>{item.category}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      <span>{item.date}</span>
                    </div>
                    {item.location && (
                      <div className="flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        <span className="line-clamp-1">{item.location}</span>
                      </div>
                    )}
                    {item.photographer && (
                      <div className="flex items-center">
                        <Camera className="h-3 w-3 mr-1" />
                        <span className="line-clamp-1">{item.photographer}</span>
                      </div>
                    )}
                  </div>
                  
                  {item.tags && item.tags.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {item.tags.slice(0, 2).map((tag, index) => (
                        <span
                          key={index}
                          className="inline-block px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                      {item.tags.length > 2 && (
                        <span className="inline-block px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                          +{item.tags.length - 2}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <ImageIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No images found</h3>
            <p className="text-gray-500">
              {searchTerm || categoryFilter !== 'all' || statusFilter !== 'all'
                ? 'Try adjusting your filters'
                : 'No gallery images have been added yet'}
            </p>
          </div>
        )}
      </div>

      {/* Gallery Item Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={closeModal}></div>
            
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
              <form onSubmit={handleSubmit}>
                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-medium text-gray-900">
                      {modalMode === 'add' ? 'Add Gallery Item' : 
                       modalMode === 'edit' ? 'Edit Gallery Item' : 'Gallery Item Details'}
                    </h3>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X className="h-6 w-6" />
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {/* Image URL */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Image URL *</label>
                      <input
                        type="url"
                        value={formData.imageUrl}
                        onChange={(e) => setFormData(prev => ({ ...prev, imageUrl: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                        placeholder="https://example.com/image.jpg"
                        required
                        disabled={modalMode === 'view'}
                      />
                      {formData.imageUrl && (
                        <div className="mt-2">
                          <Image
                            src={formData.imageUrl}
                            alt="Preview"
                            width={400}
                            height={128}
                            className="w-full h-32 object-cover rounded-lg"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        </div>
                      )}
                    </div>
                    
                    {/* Title */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                        required
                        disabled={modalMode === 'view'}
                      />
                    </div>
                    
                    {/* Description */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                        disabled={modalMode === 'view'}
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Category */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                        <select
                          value={formData.category}
                          onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value as 'Academic' | 'Sports' | 'Cultural' | 'Events' }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                          required
                          disabled={modalMode === 'view'}
                        >
                          <option value="">Select Category</option>
                          {categories.map(category => (
                            <option key={category} value={category}>{category}</option>
                          ))}
                        </select>
                      </div>
                      
                      {/* Date */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
                        <input
                          type="date"
                          value={formData.date}
                          onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                          required
                          disabled={modalMode === 'view'}
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Location */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                        <input
                          type="text"
                          value={formData.location}
                          onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                          disabled={modalMode === 'view'}
                        />
                      </div>
                      
                      {/* Photographer */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Photographer</label>
                        <input
                          type="text"
                          value={formData.photographer}
                          onChange={(e) => setFormData(prev => ({ ...prev, photographer: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                          disabled={modalMode === 'view'}
                        />
                      </div>
                    </div>
                    
                    {/* Tags */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
                      {modalMode !== 'view' && (
                        <div className="flex space-x-2 mb-3">
                          <input
                            type="text"
                            value={tagInput}
                            onChange={(e) => setTagInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                            placeholder="Add a tag"
                          />
                          <button
                            type="button"
                            onClick={addTag}
                            className="px-4 py-2 bg-[#221179] text-white rounded-lg hover:bg-[#1a0d5c] transition-colors"
                          >
                            Add
                          </button>
                        </div>
                      )}
                      <div className="flex flex-wrap gap-2">
                        {formData.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
                          >
                            {tag}
                            {modalMode !== 'view' && (
                              <button
                                type="button"
                                onClick={() => removeTag(tag)}
                                className="ml-2 text-blue-600 hover:text-blue-800"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {/* Published Status */}
                    <div>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={formData.isPublished}
                          onChange={(e) => setFormData(prev => ({ ...prev, isPublished: e.target.checked }))}
                          className="rounded border-gray-300 text-[#221179] focus:ring-[#221179]"
                          disabled={modalMode === 'view'}
                        />
                        <span className="ml-2 text-sm text-gray-700">Published</span>
                      </label>
                    </div>
                  </div>
                </div>
                
                {modalMode !== 'view' && (
                  <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                    <button
                      type="submit"
                      disabled={actionLoading === 'submit'}
                      className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-[#221179] text-base font-medium text-white hover:bg-[#1a0d5c] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#221179] sm:ml-3 sm:w-auto sm:text-sm disabled:opacity-50"
                    >
                      {actionLoading === 'submit' ? 'Saving...' : (modalMode === 'add' ? 'Add Image' : 'Update Image')}
                    </button>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:w-auto sm:text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                )}
                
                {modalMode === 'view' && (
                  <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                    <button
                      type="button"
                      onClick={() => openModal('edit', selectedItem!)}
                      className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-[#221179] text-base font-medium text-white hover:bg-[#1a0d5c] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#221179] sm:ml-3 sm:w-auto sm:text-sm"
                    >
                      Edit Image
                    </button>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:w-auto sm:text-sm"
                    >
                      Close
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Image Preview Modal */}
      {showImageModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-black bg-opacity-75 transition-opacity" onClick={() => setShowImageModal(false)}></div>
            
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
              <div className="bg-white">
                <div className="flex items-center justify-between p-4 border-b">
                  <h3 className="text-lg font-medium text-gray-900">Image Preview</h3>
                  <button
                    onClick={() => setShowImageModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>
                <div className="p-4">
                  <Image
                    src={selectedImage}
                    alt="Preview"
                    width={800}
                    height={600}
                    className="w-full h-auto max-h-96 object-contain mx-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminGallery;