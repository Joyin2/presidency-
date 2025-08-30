'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Download,
  User,
  Mail,
  GraduationCap,
  Building,
  Calendar,
  ChevronDown,
  X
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
import { Faculty } from '@/types';
import Image from 'next/image';

interface FacultyFormData {
  name: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  position: string;
  subject: string;
  qualification: string;
  experience: number;
  subjects: string[];
  bio: string;
  image: string;
  photo: string;
  joinDate: Date;
  isActive: boolean;
}

const AdminFaculty: React.FC = () => {
  const [faculty, setFaculty] = useState<Faculty[]>([]);
  const [filteredFaculty, setFilteredFaculty] = useState<Faculty[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit' | 'view'>('add');
  const [selectedFaculty, setSelectedFaculty] = useState<Faculty | null>(null);
  const [formData, setFormData] = useState<FacultyFormData>({
    name: '',
    email: '',
    phone: '',
    department: '',
    designation: '',
    position: '',
    subject: '',
    qualification: '',
    experience: 0,
    subjects: [],
    bio: '',
    image: '',
    photo: '',
    joinDate: new Date(),
    isActive: true
  });
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [subjectInput, setSubjectInput] = useState('');

  const departments = [
    'Mathematics',
    'Science',
    'English',
    'Social Studies',
    'Computer Science',
    'Physical Education',
    'Arts',
    'Music',
    'Languages'
  ];

  const positions = [
    'Principal',
    'Vice Principal',
    'Head of Department',
    'Senior Teacher',
    'Teacher',
    'Assistant Teacher',
    'Substitute Teacher'
  ];

  const filterFaculty = useCallback(() => {
    let filtered = faculty;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(member => 
        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.position.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Department filter
    if (departmentFilter !== 'all') {
      filtered = filtered.filter(member => member.department === departmentFilter);
    }

    // Status filter
    if (statusFilter !== 'all') {
      if (statusFilter === 'active') {
        filtered = filtered.filter(member => member.isActive);
      } else if (statusFilter === 'inactive') {
        filtered = filtered.filter(member => !member.isActive);
      }
    }

    setFilteredFaculty(filtered);
  }, [faculty, searchTerm, departmentFilter, statusFilter]);

  useEffect(() => {
    fetchFaculty();
  }, []);

  useEffect(() => {
    filterFaculty();
  }, [filterFaculty]);

  const fetchFaculty = async () => {
    try {
      setLoading(true);
      const q = query(collection(db, 'faculty'), orderBy('name'));
      const querySnapshot = await getDocs(q);
      
      const facultyData: Faculty[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        facultyData.push({
          id: doc.id,
          ...data,
          joinDate: data.joinDate?.toDate() || new Date()
        } as Faculty);
      });
      
      setFaculty(facultyData);
    } catch (error) {
      console.error('Error fetching faculty:', error);
    } finally {
      setLoading(false);
    }
  };



  const openModal = (mode: 'add' | 'edit' | 'view', member?: Faculty) => {
    setModalMode(mode);
    if (member) {
      setSelectedFaculty(member);
      setFormData({
        name: member.name,
        email: member.email,
        phone: member.phone,
        department: member.department,
        designation: member.designation,
        position: member.position,
        subject: member.subject,
        qualification: member.qualification,
        experience: member.experience,
        subjects: member.subjects || [],
        bio: member.bio,
        image: member.image,
        photo: member.photo,
        joinDate: member.joinDate,
        isActive: member.isActive
      });
    } else {
      setSelectedFaculty(null);
      setFormData({
        name: '',
        email: '',
        phone: '',
        department: '',
        designation: '',
        position: '',
        subject: '',
        qualification: '',
        experience: 0,
        subjects: [],
        bio: '',
        image: '',
        photo: '',
        joinDate: new Date(),
        isActive: true
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedFaculty(null);
    setSubjectInput('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      setActionLoading('submit');
      
      const facultyData = {
        ...formData,
        joinDate: Timestamp.fromDate(formData.joinDate),
        updatedAt: Timestamp.now()
      };

      if (modalMode === 'add') {
        const docRef = await addDoc(collection(db, 'faculty'), {
          ...facultyData,
          createdAt: Timestamp.now()
        });
        
        const newFaculty: Faculty = {
          id: docRef.id,
          ...formData,
          createdAt: new Date(),
          updatedAt: new Date()
        };
        
        setFaculty(prev => [...prev, newFaculty]);
      } else if (modalMode === 'edit' && selectedFaculty) {
        await updateDoc(doc(db, 'faculty', selectedFaculty.id!), facultyData);
        
        setFaculty(prev => 
          prev.map(member => 
            member.id === selectedFaculty.id 
              ? { ...member, ...formData, updatedAt: new Date() }
              : member
          )
        );
      }
      
      closeModal();
    } catch (error) {
      console.error('Error saving faculty:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const deleteFaculty = async (id: string) => {
    if (!confirm('Are you sure you want to delete this faculty member? This action cannot be undone.')) {
      return;
    }

    try {
      setActionLoading(id);
      await deleteDoc(doc(db, 'faculty', id));
      setFaculty(prev => prev.filter(member => member.id !== id));
    } catch (error) {
      console.error('Error deleting faculty:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const toggleStatus = async (id: string, currentStatus: boolean) => {
    try {
      setActionLoading(id);
      await updateDoc(doc(db, 'faculty', id), {
        isActive: !currentStatus,
        updatedAt: Timestamp.now()
      });
      
      setFaculty(prev => 
        prev.map(member => 
          member.id === id 
            ? { ...member, isActive: !currentStatus, updatedAt: new Date() }
            : member
        )
      );
    } catch (error) {
      console.error('Error updating faculty status:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const addSubject = () => {
    if (subjectInput.trim() && !formData.subjects.includes(subjectInput.trim())) {
      setFormData(prev => ({
        ...prev,
        subjects: [...prev.subjects, subjectInput.trim()]
      }));
      setSubjectInput('');
    }
  };

  const removeSubject = (subject: string) => {
    setFormData(prev => ({
      ...prev,
      subjects: prev.subjects.filter(s => s !== subject)
    }));
  };

  const exportFaculty = () => {
    const csvContent = [
      ['Name', 'Email', 'Phone', 'Department', 'Position', 'Qualification', 'Experience', 'Subjects', 'Status', 'Join Date'].join(','),
      ...filteredFaculty.map(member => [
        `"${member.name}"`,
        member.email,
        member.phone,
        member.department,
        member.position,
        `"${member.qualification}"`,
        member.experience,
        `"${(member.subjects || []).join(', ')}"`,
        member.isActive ? 'Active' : 'Inactive',
        member.joinDate.toLocaleDateString()
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `faculty_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const activeFaculty = faculty.filter(member => member.isActive).length;
  const inactiveFaculty = faculty.filter(member => !member.isActive).length;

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
          <h1 className="text-3xl font-bold text-gray-900">Faculty Management</h1>
          <p className="mt-2 text-gray-600">
            Manage faculty members and their information
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button
            onClick={exportFaculty}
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
            <span>Add Faculty</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <User className="h-8 w-8 text-blue-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">Total Faculty</p>
              <p className="text-2xl font-bold text-gray-900">{faculty.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <GraduationCap className="h-8 w-8 text-green-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">Active</p>
              <p className="text-2xl font-bold text-gray-900">{activeFaculty}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <Building className="h-8 w-8 text-purple-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">Departments</p>
              <p className="text-2xl font-bold text-gray-900">{new Set(faculty.map(f => f.department)).size}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <Calendar className="h-8 w-8 text-red-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">Inactive</p>
              <p className="text-2xl font-bold text-gray-900">{inactiveFaculty}</p>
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
              placeholder="Search faculty..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
            />
          </div>

          {/* Department Filter */}
          <div className="relative">
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent appearance-none"
            >
              <option value="all">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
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
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-center md:justify-start">
            <span className="text-sm text-gray-600">
              {filteredFaculty.length} of {faculty.length} faculty
            </span>
          </div>
        </div>
      </div>

      {/* Faculty Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {filteredFaculty.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Faculty
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Department
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Position
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Experience
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredFaculty.map((member) => (
                  <tr key={member.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          {member.image ? (
                            <Image className="h-10 w-10 rounded-full object-cover" src={member.image} alt={member.name} width={40} height={40} />
                          ) : (
                            <div className="h-10 w-10 rounded-full bg-[#221179] flex items-center justify-center">
                              <User className="h-5 w-5 text-white" />
                            </div>
                          )}
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{member.name}</div>
                          <div className="text-sm text-gray-500 flex items-center">
                            <Mail className="h-3 w-3 mr-1" />
                            {member.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{member.department}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{member.position}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{member.experience} years</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => toggleStatus(member.id!, member.isActive)}
                        disabled={actionLoading === member.id}
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          member.isActive
                            ? 'bg-green-100 text-green-800 hover:bg-green-200'
                            : 'bg-red-100 text-red-800 hover:bg-red-200'
                        } transition-colors disabled:opacity-50`}
                      >
                        {member.isActive ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => openModal('view', member)}
                          className="text-blue-600 hover:text-blue-900 p-1 rounded"
                          title="View details"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => openModal('edit', member)}
                          className="text-indigo-600 hover:text-indigo-900 p-1 rounded"
                          title="Edit faculty"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => deleteFaculty(member.id!)}
                          disabled={actionLoading === member.id}
                          className="text-red-600 hover:text-red-900 p-1 rounded disabled:opacity-50"
                          title="Delete faculty"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12">
            <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No faculty found</h3>
            <p className="text-gray-500">
              {searchTerm || departmentFilter !== 'all' || statusFilter !== 'all'
                ? 'Try adjusting your filters'
                : 'No faculty members have been added yet'}
            </p>
          </div>
        )}
      </div>

      {/* Faculty Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={closeModal}></div>
            
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
              <form onSubmit={handleSubmit}>
                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-medium text-gray-900">
                      {modalMode === 'add' ? 'Add Faculty Member' : 
                       modalMode === 'edit' ? 'Edit Faculty Member' : 'Faculty Details'}
                    </h3>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X className="h-6 w-6" />
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Basic Information */}
                    <div className="space-y-4">
                      <h4 className="text-md font-medium text-gray-900">Basic Information</h4>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                          required
                          disabled={modalMode === 'view'}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                          required
                          disabled={modalMode === 'view'}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                          disabled={modalMode === 'view'}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Department *</label>
                        <select
                          value={formData.department}
                          onChange={(e) => setFormData(prev => ({ ...prev, department: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                          required
                          disabled={modalMode === 'view'}
                        >
                          <option value="">Select Department</option>
                          {departments.map(dept => (
                            <option key={dept} value={dept}>{dept}</option>
                          ))}
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Position *</label>
                        <select
                          value={formData.position}
                          onChange={(e) => setFormData(prev => ({ ...prev, position: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                          required
                          disabled={modalMode === 'view'}
                        >
                          <option value="">Select Position</option>
                          {positions.map(pos => (
                            <option key={pos} value={pos}>{pos}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    
                    {/* Professional Information */}
                    <div className="space-y-4">
                      <h4 className="text-md font-medium text-gray-900">Professional Information</h4>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Qualification *</label>
                        <input
                          type="text"
                          value={formData.qualification}
                          onChange={(e) => setFormData(prev => ({ ...prev, qualification: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                          placeholder="e.g., M.Sc. Mathematics"
                          required
                          disabled={modalMode === 'view'}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Experience (years) *</label>
                        <input
                          type="number"
                          value={formData.experience}
                          onChange={(e) => setFormData(prev => ({ ...prev, experience: parseInt(e.target.value) || 0 }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                          min="0"
                          required
                          disabled={modalMode === 'view'}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Join Date *</label>
                        <input
                          type="date"
                          value={formData.joinDate.toISOString().split('T')[0]}
                          onChange={(e) => setFormData(prev => ({ ...prev, joinDate: new Date(e.target.value) }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                          required
                          disabled={modalMode === 'view'}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Profile Image URL</label>
                        <input
                          type="url"
                          value={formData.image}
                          onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                          placeholder="https://example.com/image.jpg"
                          disabled={modalMode === 'view'}
                        />
                      </div>
                      
                      <div>
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            checked={formData.isActive}
                            onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.checked }))}
                            className="rounded border-gray-300 text-[#221179] focus:ring-[#221179]"
                            disabled={modalMode === 'view'}
                          />
                          <span className="ml-2 text-sm text-gray-700">Active Faculty Member</span>
                        </label>
                      </div>
                    </div>
                  </div>
                  
                  {/* Subjects */}
                  <div className="mt-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Subjects Taught</label>
                    {modalMode !== 'view' && (
                      <div className="flex space-x-2 mb-3">
                        <input
                          type="text"
                          value={subjectInput}
                          onChange={(e) => setSubjectInput(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSubject())}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                          placeholder="Add a subject"
                        />
                        <button
                          type="button"
                          onClick={addSubject}
                          className="px-4 py-2 bg-[#221179] text-white rounded-lg hover:bg-[#1a0d5c] transition-colors"
                        >
                          Add
                        </button>
                      </div>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {formData.subjects.map((subject, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
                        >
                          {subject}
                          {modalMode !== 'view' && (
                            <button
                              type="button"
                              onClick={() => removeSubject(subject)}
                              className="ml-2 text-blue-600 hover:text-blue-800"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Bio */}
                  <div className="mt-6">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Biography</label>
                    <textarea
                      value={formData.bio}
                      onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                      placeholder="Brief biography of the faculty member..."
                      disabled={modalMode === 'view'}
                    />
                  </div>
                </div>
                
                {modalMode !== 'view' && (
                  <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                    <button
                      type="submit"
                      disabled={actionLoading === 'submit'}
                      className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-[#221179] text-base font-medium text-white hover:bg-[#1a0d5c] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#221179] sm:ml-3 sm:w-auto sm:text-sm disabled:opacity-50"
                    >
                      {actionLoading === 'submit' ? 'Saving...' : (modalMode === 'add' ? 'Add Faculty' : 'Update Faculty')}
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
                      onClick={() => openModal('edit', selectedFaculty!)}
                      className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-[#221179] text-base font-medium text-white hover:bg-[#1a0d5c] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#221179] sm:ml-3 sm:w-auto sm:text-sm"
                    >
                      Edit Faculty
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

export default AdminFaculty;