'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Download, 
  MapPin,
  Clock,
  Users,
  ChevronDown,
  X,
  CalendarDays,
  AlertCircle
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
import { Event } from '@/types';
import Image from 'next/image';

interface EventFormData {
  title: string;
  description: string;
  date: Date;
  time: string;
  location: string;
  category: string;
  maxAttendees?: number;
  registrationRequired: boolean;
  isPublished: boolean;
  isFeatured: boolean;
  imageUrl: string;
  organizer: string;
  contactEmail: string;
  contactPhone: string;
}

const AdminEvents: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit' | 'view'>('add');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [formData, setFormData] = useState<EventFormData>({
    title: '',
    description: '',
    date: new Date(),
    time: '',
    location: '',
    category: '',
    maxAttendees: undefined,
    registrationRequired: false,
    isPublished: true,
    isFeatured: false,
    imageUrl: '',
    organizer: '',
    contactEmail: '',
    contactPhone: ''
  });
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const categories = [
    'Academic',
    'Sports',
    'Cultural',
    'Social',
    'Workshop',
    'Seminar',
    'Competition',
    'Graduation',
    'Meeting',
    'Conference',
    'Exhibition',
    'Fundraising'
  ];

  const filterEvents = useCallback(() => {
    let filtered = events;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(event => 
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.organizer.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(event => event.category === categoryFilter);
    }

    // Status filter
    if (statusFilter !== 'all') {
      if (statusFilter === 'published') {
        filtered = filtered.filter(event => event.isPublished);
      } else if (statusFilter === 'draft') {
        filtered = filtered.filter(event => !event.isPublished);
      } else if (statusFilter === 'featured') {
        filtered = filtered.filter(event => event.isFeatured);
      }
    }

    // Date filter
    if (dateFilter !== 'all') {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);
      const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
      const nextMonth = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);

      if (dateFilter === 'upcoming') {
        filtered = filtered.filter(event => event.date >= today);
      } else if (dateFilter === 'past') {
        filtered = filtered.filter(event => event.date < today);
      } else if (dateFilter === 'today') {
        filtered = filtered.filter(event => 
          event.date >= today && event.date < tomorrow
        );
      } else if (dateFilter === 'this_week') {
        filtered = filtered.filter(event => 
          event.date >= today && event.date < nextWeek
        );
      } else if (dateFilter === 'this_month') {
        filtered = filtered.filter(event => 
          event.date >= today && event.date < nextMonth
        );
      }
    }

    setFilteredEvents(filtered);
  }, [events, searchTerm, categoryFilter, statusFilter, dateFilter]);

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    filterEvents();
  }, [filterEvents]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const q = query(collection(db, 'events'), orderBy('date', 'asc'));
      const querySnapshot = await getDocs(q);
      
      const eventsData: Event[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        eventsData.push({
          id: doc.id,
          ...data,
          date: data.date?.toDate() || new Date(),
          createdAt: data.createdAt?.toDate() || new Date(),
          updatedAt: data.updatedAt?.toDate() || new Date()
        } as Event);
      });
      
      setEvents(eventsData);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };



  const openModal = (mode: 'add' | 'edit' | 'view', event?: Event) => {
    setModalMode(mode);
    if (event) {
      setSelectedEvent(event);
      setFormData({
        title: event.title,
        description: event.description,
        date: event.date,
        time: event.time,
        location: event.location,
        category: event.category,
        maxAttendees: event.maxAttendees,
        registrationRequired: event.registrationRequired,
        isPublished: event.isPublished,
        isFeatured: event.isFeatured || false,
        imageUrl: event.imageUrl || '',
        organizer: event.organizer,
        contactEmail: event.contactEmail || '',
        contactPhone: event.contactPhone || ''
      });
    } else {
      setSelectedEvent(null);
      setFormData({
        title: '',
        description: '',
        date: new Date(),
        time: '',
        location: '',
        category: '',
        maxAttendees: undefined,
        registrationRequired: false,
        isPublished: true,
        isFeatured: false,
        imageUrl: '',
        organizer: '',
        contactEmail: '',
        contactPhone: ''
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedEvent(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      setActionLoading('submit');
      
      const eventData = {
        ...formData,
        date: Timestamp.fromDate(formData.date),
        updatedAt: Timestamp.now()
      };

      if (modalMode === 'add') {
        const docRef = await addDoc(collection(db, 'events'), {
          ...eventData,
          createdAt: Timestamp.now(),
          attendees: []
        });
        
        const newEvent: Event = {
          id: docRef.id,
          ...formData,
          createdAt: new Date(),
          updatedAt: new Date(),
          attendees: []
        };
        
        setEvents(prev => [newEvent, ...prev]);
      } else if (modalMode === 'edit' && selectedEvent) {
        await updateDoc(doc(db, 'events', selectedEvent.id!), eventData);
        
        setEvents(prev => 
          prev.map(event => 
            event.id === selectedEvent.id 
              ? { ...event, ...formData, updatedAt: new Date() }
              : event
          )
        );
      }
      
      closeModal();
    } catch (error) {
      console.error('Error saving event:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const deleteEvent = async (id: string) => {
    if (!confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
      return;
    }

    try {
      setActionLoading(id);
      await deleteDoc(doc(db, 'events', id));
      setEvents(prev => prev.filter(event => event.id !== id));
    } catch (error) {
      console.error('Error deleting event:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const togglePublishStatus = async (id: string, currentStatus: boolean) => {
    try {
      setActionLoading(id);
      await updateDoc(doc(db, 'events', id), {
        isPublished: !currentStatus,
        updatedAt: Timestamp.now()
      });
      
      setEvents(prev => 
        prev.map(event => 
          event.id === id 
            ? { ...event, isPublished: !currentStatus, updatedAt: new Date() }
            : event
        )
      );
    } catch (error) {
      console.error('Error updating publish status:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const toggleFeaturedStatus = async (id: string, currentStatus: boolean) => {
    try {
      setActionLoading(id);
      await updateDoc(doc(db, 'events', id), {
        isFeatured: !currentStatus,
        updatedAt: Timestamp.now()
      });
      
      setEvents(prev => 
        prev.map(event => 
          event.id === id 
            ? { ...event, isFeatured: !currentStatus, updatedAt: new Date() }
            : event
        )
      );
    } catch (error) {
      console.error('Error updating featured status:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const exportEvents = () => {
    const csvContent = [
      ['Title', 'Date', 'Time', 'Location', 'Category', 'Organizer', 'Status', 'Attendees', 'Max Attendees'].join(','),
      ...filteredEvents.map(event => [
        `"${event.title}"`,
        event.date.toLocaleDateString(),
        event.time,
        `"${event.location}"`,
        event.category,
        `"${event.organizer}"`,
        event.isPublished ? 'Published' : 'Draft',
        (event.attendees || []).length,
        event.maxAttendees || 'Unlimited'
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `events_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const getEventStatus = (event: Event) => {
    const now = new Date();
    const eventDate = new Date(event.date);
    
    if (eventDate < now) {
      return { status: 'past', color: 'gray', text: 'Past' };
    } else if (eventDate.toDateString() === now.toDateString()) {
      return { status: 'today', color: 'green', text: 'Today' };
    } else {
      return { status: 'upcoming', color: 'blue', text: 'Upcoming' };
    }
  };

  const upcomingEvents = events.filter(event => event.date >= new Date()).length;
  const featuredEvents = events.filter(event => event.isFeatured).length;
  const totalAttendees = events.reduce((sum, event) => sum + (event.attendees?.length || 0), 0);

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
          <h1 className="text-3xl font-bold text-gray-900">Events Management</h1>
          <p className="mt-2 text-gray-600">
            Create and manage school events and activities
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button
            onClick={exportEvents}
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
            <span>New Event</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <CalendarDays className="h-8 w-8 text-blue-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">Total Events</p>
              <p className="text-2xl font-bold text-gray-900">{events.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <Clock className="h-8 w-8 text-green-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">Upcoming</p>
              <p className="text-2xl font-bold text-gray-900">{upcomingEvents}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <Eye className="h-8 w-8 text-purple-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">Featured</p>
              <p className="text-2xl font-bold text-gray-900">{featuredEvents}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <Users className="h-8 w-8 text-orange-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">Total Attendees</p>
              <p className="text-2xl font-bold text-gray-900">{totalAttendees}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search events..."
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
              <option value="featured">Featured</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>

          {/* Date Filter */}
          <div className="relative">
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent appearance-none"
            >
              <option value="all">All Dates</option>
              <option value="upcoming">Upcoming</option>
              <option value="past">Past</option>
              <option value="today">Today</option>
              <option value="this_week">This Week</option>
              <option value="this_month">This Month</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-center md:justify-start">
            <span className="text-sm text-gray-600">
              {filteredEvents.length} of {events.length} events
            </span>
          </div>
        </div>
      </div>

      {/* Events Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {filteredEvents.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Event
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date & Time
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Attendees
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredEvents.map((event) => {
                  const eventStatus = getEventStatus(event);
                  return (
                    <tr key={event.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-start space-x-3">
                          {event.imageUrl && (
                            <Image
                              src={event.imageUrl}
                              alt={event.title}
                              width={64}
                              height={48}
                              className="w-16 h-12 object-cover rounded-lg"
                            />
                          )}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2">
                              <h3 className="text-sm font-medium text-gray-900 line-clamp-1">
                                {event.title}
                              </h3>
                              {event.isFeatured && (
                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                  Featured
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-gray-500 line-clamp-2 mt-1">
                              {event.description}
                            </p>
                            <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                              <span className="flex items-center">
                                <MapPin className="h-3 w-3 mr-1" />
                                {event.location}
                              </span>
                              <span className="flex items-center">
                                <Users className="h-3 w-3 mr-1" />
                                {event.organizer}
                              </span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {event.date.toLocaleDateString()}
                        </div>
                        <div className="text-sm text-gray-500">
                          {event.time}
                        </div>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium mt-1 ${
                          eventStatus.color === 'green' ? 'bg-green-100 text-green-800' :
                          eventStatus.color === 'blue' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {eventStatus.text}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {event.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => togglePublishStatus(event.id!, event.isPublished)}
                          disabled={actionLoading === event.id}
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium transition-colors disabled:opacity-50 ${
                            event.isPublished
                              ? 'bg-green-100 text-green-800 hover:bg-green-200'
                              : 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                          }`}
                        >
                          {event.isPublished ? 'Published' : 'Draft'}
                        </button>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <div>
                          <div className="font-medium">
                            {(event.attendees || []).length}
                            {event.maxAttendees && ` / ${event.maxAttendees}`}
                          </div>
                          {event.registrationRequired && (
                            <div className="text-xs text-gray-500">Registration required</div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => openModal('view', event)}
                            className="text-blue-600 hover:text-blue-900 p-1 rounded transition-colors"
                            title="View event"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => toggleFeaturedStatus(event.id!, event.isFeatured || false)}
                            disabled={actionLoading === event.id}
                            className={`p-1 rounded transition-colors disabled:opacity-50 ${
                              event.isFeatured
                                ? 'text-yellow-600 hover:text-yellow-900'
                                : 'text-gray-400 hover:text-yellow-600'
                            }`}
                            title={event.isFeatured ? 'Remove from featured' : 'Add to featured'}
                          >
                            <AlertCircle className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => openModal('edit', event)}
                            className="text-indigo-600 hover:text-indigo-900 p-1 rounded transition-colors"
                            title="Edit event"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => deleteEvent(event.id!)}
                            disabled={actionLoading === event.id}
                            className="text-red-600 hover:text-red-900 p-1 rounded transition-colors disabled:opacity-50"
                            title="Delete event"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12">
            <CalendarDays className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No events found</h3>
            <p className="text-gray-500">
              {searchTerm || categoryFilter !== 'all' || statusFilter !== 'all' || dateFilter !== 'all'
                ? 'Try adjusting your filters'
                : 'No events have been created yet'}
            </p>
          </div>
        )}
      </div>

      {/* Event Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={closeModal}></div>
            
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-3xl sm:w-full">
              <form onSubmit={handleSubmit}>
                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-medium text-gray-900">
                      {modalMode === 'add' ? 'Create New Event' : 
                       modalMode === 'edit' ? 'Edit Event' : 'Event Details'}
                    </h3>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X className="h-6 w-6" />
                    </button>
                  </div>
                  
                  <div className="space-y-6">
                    {/* Title */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Event Title *</label>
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
                      <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                        required
                        disabled={modalMode === 'view'}
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Date */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
                        <input
                          type="date"
                          value={formData.date.toISOString().split('T')[0]}
                          onChange={(e) => setFormData(prev => ({ ...prev, date: new Date(e.target.value) }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                          required
                          disabled={modalMode === 'view'}
                        />
                      </div>
                      
                      {/* Time */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Time *</label>
                        <input
                          type="time"
                          value={formData.time}
                          onChange={(e) => setFormData(prev => ({ ...prev, time: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                          required
                          disabled={modalMode === 'view'}
                        />
                      </div>
                      
                      {/* Category */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                        <select
                          value={formData.category}
                          onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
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
                    </div>
                    
                    {/* Location */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
                      <input
                        type="text"
                        value={formData.location}
                        onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                        required
                        disabled={modalMode === 'view'}
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Organizer */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Organizer *</label>
                        <input
                          type="text"
                          value={formData.organizer}
                          onChange={(e) => setFormData(prev => ({ ...prev, organizer: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                          required
                          disabled={modalMode === 'view'}
                        />
                      </div>
                      
                      {/* Max Attendees */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Max Attendees</label>
                        <input
                          type="number"
                          value={formData.maxAttendees || ''}
                          onChange={(e) => setFormData(prev => ({ ...prev, maxAttendees: e.target.value ? parseInt(e.target.value) : undefined }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                          placeholder="Unlimited"
                          disabled={modalMode === 'view'}
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Contact Email */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Contact Email</label>
                        <input
                          type="email"
                          value={formData.contactEmail}
                          onChange={(e) => setFormData(prev => ({ ...prev, contactEmail: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                          disabled={modalMode === 'view'}
                        />
                      </div>
                      
                      {/* Contact Phone */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Contact Phone</label>
                        <input
                          type="tel"
                          value={formData.contactPhone}
                          onChange={(e) => setFormData(prev => ({ ...prev, contactPhone: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                          disabled={modalMode === 'view'}
                        />
                      </div>
                    </div>
                    
                    {/* Image URL */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Event Image URL</label>
                      <input
                        type="url"
                        value={formData.imageUrl}
                        onChange={(e) => setFormData(prev => ({ ...prev, imageUrl: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                        placeholder="https://example.com/image.jpg"
                        disabled={modalMode === 'view'}
                      />
                    </div>
                    
                    {/* Options */}
                    <div className="flex flex-wrap gap-6">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={formData.registrationRequired}
                          onChange={(e) => setFormData(prev => ({ ...prev, registrationRequired: e.target.checked }))}
                          className="rounded border-gray-300 text-[#221179] focus:ring-[#221179]"
                          disabled={modalMode === 'view'}
                        />
                        <span className="ml-2 text-sm text-gray-700">Registration Required</span>
                      </label>
                      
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
                      
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={formData.isFeatured}
                          onChange={(e) => setFormData(prev => ({ ...prev, isFeatured: e.target.checked }))}
                          className="rounded border-gray-300 text-[#221179] focus:ring-[#221179]"
                          disabled={modalMode === 'view'}
                        />
                        <span className="ml-2 text-sm text-gray-700">Featured</span>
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
                      {actionLoading === 'submit' ? 'Saving...' : (modalMode === 'add' ? 'Create Event' : 'Update Event')}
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
                      onClick={() => openModal('edit', selectedEvent!)}
                      className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-[#221179] text-base font-medium text-white hover:bg-[#1a0d5c] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#221179] sm:ml-3 sm:w-auto sm:text-sm"
                    >
                      Edit Event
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
    </div>
  );
};

export default AdminEvents;