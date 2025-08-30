'use client';

import React, { useState, useEffect } from 'react';
import { 
  Save, 
  Upload, 
  Eye, 
  EyeOff, 
  School, 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  Linkedin,
  Bell,
  Shield,
  Database,
  Palette,
  Settings as SettingsIcon,
  Users,
  Calendar,
  FileText,
  Image as ImageIcon,
  AlertCircle
} from 'lucide-react';
import { 
  doc, 
  getDoc, 
  updateDoc, 
  Timestamp
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

interface SchoolSettings {
  // Basic Information
  schoolName: string;
  tagline: string;
  description: string;
  logo: string;
  favicon: string;
  
  // Contact Information
  email: string;
  phone: string;
  address: string;
  website: string;
  
  // Social Media
  facebook: string;
  twitter: string;
  instagram: string;
  youtube: string;
  linkedin: string;
  
  // Academic Settings
  academicYear: string;
  currentSemester: string;
  gradeSystem: string;
  
  // Admission Settings
  admissionOpen: boolean;
  admissionDeadline: Date;
  admissionFee: number;
  
  // Notification Settings
  emailNotifications: boolean;
  smsNotifications: boolean;
  pushNotifications: boolean;
  
  // Security Settings
  twoFactorAuth: boolean;
  sessionTimeout: number;
  passwordPolicy: {
    minLength: number;
    requireUppercase: boolean;
    requireLowercase: boolean;
    requireNumbers: boolean;
    requireSymbols: boolean;
  };
  
  // Theme Settings
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  darkMode: boolean;
  
  // SEO Settings
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  
  // System Settings
  maintenanceMode: boolean;
  backupFrequency: string;
  dataRetention: number;
  
  updatedAt: Date;
}

const AdminSettings: React.FC = () => {
  const [settings, setSettings] = useState<SchoolSettings>({
    schoolName: '',
    tagline: '',
    description: '',
    logo: '/logo.jpg',
    favicon: '',
    email: '',
    phone: '',
    address: '',
    website: '',
    facebook: '',
    twitter: '',
    instagram: '',
    youtube: '',
    linkedin: '',
    academicYear: '',
    currentSemester: '',
    gradeSystem: '',
    admissionOpen: false,
    admissionDeadline: new Date(),
    admissionFee: 0,
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    twoFactorAuth: false,
    sessionTimeout: 30,
    passwordPolicy: {
      minLength: 8,
      requireUppercase: true,
      requireLowercase: true,
      requireNumbers: true,
      requireSymbols: false
    },
    primaryColor: '#221179',
    secondaryColor: '#FFD700',
    accentColor: '#FF6B35',
    darkMode: false,
    metaTitle: '',
    metaDescription: '',
    metaKeywords: '',
    maintenanceMode: false,
    backupFrequency: 'daily',
    dataRetention: 365,
    updatedAt: new Date()
  });
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('general');
  const [showPassword, setShowPassword] = useState(false);
  const [unsavedChanges, setUnsavedChanges] = useState(false);

  const tabs = [
    { id: 'general', label: 'General', icon: School },
    { id: 'contact', label: 'Contact', icon: Mail },
    { id: 'academic', label: 'Academic', icon: Calendar },
    { id: 'admission', label: 'Admission', icon: Users },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'theme', label: 'Theme', icon: Palette },
    { id: 'seo', label: 'SEO', icon: Globe },
    { id: 'system', label: 'System', icon: Database }
  ];

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const docRef = doc(db, 'settings', 'school');
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        const data = docSnap.data();
        setSettings({
          ...settings,
          ...data,
          admissionDeadline: data.admissionDeadline?.toDate() || new Date(),
          updatedAt: data.updatedAt?.toDate() || new Date()
        });
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setSettings(prev => ({ ...prev, [field]: value }));
    setUnsavedChanges(true);
  };

  const handleNestedInputChange = (parent: string, field: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [parent]: {
        ...prev[parent as keyof SchoolSettings] as any,
        [field]: value
      }
    }));
    setUnsavedChanges(true);
  };

  const saveSettings = async () => {
    try {
      setSaving(true);
      const docRef = doc(db, 'settings', 'school');
      
      const settingsData = {
        ...settings,
        admissionDeadline: Timestamp.fromDate(settings.admissionDeadline),
        updatedAt: Timestamp.now()
      };
      
      await updateDoc(docRef, settingsData);
      setUnsavedChanges(false);
      
      // Show success message
      alert('Settings saved successfully!');
    } catch (error) {
      console.error('Error saving settings:', error);
      alert('Error saving settings. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const resetToDefaults = () => {
    if (confirm('Are you sure you want to reset all settings to default values? This action cannot be undone.')) {
      setSettings({
        schoolName: 'Presidency International School',
        tagline: 'Excellence in Education',
        description: 'A premier educational institution committed to academic excellence and character development.',
        logo: '/logo.jpg',
        favicon: '',
        email: 'info@presidencyschool.edu',
        phone: '+1 (555) 123-4567',
        address: '123 Education Street, Learning City, LC 12345',
        website: 'https://presidencyschool.edu',
        facebook: '',
        twitter: '',
        instagram: '',
        youtube: '',
        linkedin: '',
        academicYear: '2024-2025',
        currentSemester: 'Fall 2024',
        gradeSystem: 'A-F',
        admissionOpen: true,
        admissionDeadline: new Date(),
        admissionFee: 100,
        emailNotifications: true,
        smsNotifications: false,
        pushNotifications: true,
        twoFactorAuth: false,
        sessionTimeout: 30,
        passwordPolicy: {
          minLength: 8,
          requireUppercase: true,
          requireLowercase: true,
          requireNumbers: true,
          requireSymbols: false
        },
        primaryColor: '#221179',
        secondaryColor: '#FFD700',
        accentColor: '#FF6B35',
        darkMode: false,
        metaTitle: 'Presidency International School - Excellence in Education',
        metaDescription: 'Discover excellence in education at Presidency International School. We provide quality education with modern facilities and experienced faculty.',
        metaKeywords: 'school, education, international, presidency, learning, students, academic excellence',
        maintenanceMode: false,
        backupFrequency: 'daily',
        dataRetention: 365,
        updatedAt: new Date()
      });
      setUnsavedChanges(true);
    }
  };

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
          <h1 className="text-3xl font-bold text-gray-900">School Settings</h1>
          <p className="mt-2 text-gray-600">
            Configure your school's information and system preferences
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button
            onClick={resetToDefaults}
            className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
          >
            Reset to Defaults
          </button>
          <button
            onClick={saveSettings}
            disabled={saving || !unsavedChanges}
            className="bg-[#221179] text-white px-4 py-2 rounded-lg hover:bg-[#1a0d5c] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            <Save className="h-4 w-4" />
            <span>{saving ? 'Saving...' : 'Save Changes'}</span>
          </button>
        </div>
      </div>

      {/* Unsaved Changes Warning */}
      {unsavedChanges && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center">
            <AlertCircle className="h-5 w-5 text-yellow-600 mr-2" />
            <span className="text-yellow-800">You have unsaved changes. Don't forget to save your settings.</span>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-[#221179] text-[#221179]'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {/* General Settings */}
          {activeTab === 'general' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">School Name *</label>
                  <input
                    type="text"
                    value={settings.schoolName}
                    onChange={(e) => handleInputChange('schoolName', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tagline</label>
                  <input
                    type="text"
                    value={settings.tagline}
                    onChange={(e) => handleInputChange('tagline', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                    placeholder="Excellence in Education"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={settings.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                  placeholder="Brief description of your school..."
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Logo URL</label>
                  <input
                    type="url"
                    value={settings.logo}
                    onChange={(e) => handleInputChange('logo', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                    placeholder="https://example.com/logo.png"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Favicon URL</label>
                  <input
                    type="url"
                    value={settings.favicon}
                    onChange={(e) => handleInputChange('favicon', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                    placeholder="https://example.com/favicon.ico"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Contact Settings */}
          {activeTab === 'contact' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    value={settings.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    value={settings.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
                <textarea
                  value={settings.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Website URL</label>
                <input
                  type="url"
                  value={settings.website}
                  onChange={(e) => handleInputChange('website', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                  placeholder="https://yourschool.edu"
                />
              </div>
              
              <div className="border-t pt-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Social Media Links</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                      <Facebook className="h-4 w-4 mr-2 text-blue-600" />
                      Facebook
                    </label>
                    <input
                      type="url"
                      value={settings.facebook}
                      onChange={(e) => handleInputChange('facebook', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                      placeholder="https://facebook.com/yourschool"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                      <Twitter className="h-4 w-4 mr-2 text-blue-400" />
                      Twitter
                    </label>
                    <input
                      type="url"
                      value={settings.twitter}
                      onChange={(e) => handleInputChange('twitter', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                      placeholder="https://twitter.com/yourschool"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                      <Instagram className="h-4 w-4 mr-2 text-pink-600" />
                      Instagram
                    </label>
                    <input
                      type="url"
                      value={settings.instagram}
                      onChange={(e) => handleInputChange('instagram', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                      placeholder="https://instagram.com/yourschool"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                      <Youtube className="h-4 w-4 mr-2 text-red-600" />
                      YouTube
                    </label>
                    <input
                      type="url"
                      value={settings.youtube}
                      onChange={(e) => handleInputChange('youtube', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                      placeholder="https://youtube.com/yourschool"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                      <Linkedin className="h-4 w-4 mr-2 text-blue-700" />
                      LinkedIn
                    </label>
                    <input
                      type="url"
                      value={settings.linkedin}
                      onChange={(e) => handleInputChange('linkedin', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                      placeholder="https://linkedin.com/company/yourschool"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Academic Settings */}
          {activeTab === 'academic' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Academic Year *</label>
                  <input
                    type="text"
                    value={settings.academicYear}
                    onChange={(e) => handleInputChange('academicYear', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                    placeholder="2024-2025"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Current Semester *</label>
                  <input
                    type="text"
                    value={settings.currentSemester}
                    onChange={(e) => handleInputChange('currentSemester', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                    placeholder="Fall 2024"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Grade System *</label>
                  <select
                    value={settings.gradeSystem}
                    onChange={(e) => handleInputChange('gradeSystem', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                    required
                  >
                    <option value="">Select Grade System</option>
                    <option value="A-F">A-F Letter Grades</option>
                    <option value="1-10">1-10 Numeric Scale</option>
                    <option value="1-100">1-100 Percentage</option>
                    <option value="Pass/Fail">Pass/Fail</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Admission Settings */}
          {activeTab === 'admission' && (
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={settings.admissionOpen}
                    onChange={(e) => handleInputChange('admissionOpen', e.target.checked)}
                    className="rounded border-gray-300 text-[#221179] focus:ring-[#221179]"
                  />
                  <span className="ml-2 text-sm font-medium text-gray-700">Admission Open</span>
                </label>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Admission Deadline</label>
                  <input
                    type="date"
                    value={settings.admissionDeadline.toISOString().split('T')[0]}
                    onChange={(e) => handleInputChange('admissionDeadline', new Date(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Admission Fee ($)</label>
                  <input
                    type="number"
                    value={settings.admissionFee}
                    onChange={(e) => handleInputChange('admissionFee', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Notification Settings */}
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <div className="space-y-4">
                <label className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-medium text-gray-700">Email Notifications</span>
                    <p className="text-sm text-gray-500">Receive notifications via email</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.emailNotifications}
                    onChange={(e) => handleInputChange('emailNotifications', e.target.checked)}
                    className="rounded border-gray-300 text-[#221179] focus:ring-[#221179]"
                  />
                </label>
                
                <label className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-medium text-gray-700">SMS Notifications</span>
                    <p className="text-sm text-gray-500">Receive notifications via SMS</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.smsNotifications}
                    onChange={(e) => handleInputChange('smsNotifications', e.target.checked)}
                    className="rounded border-gray-300 text-[#221179] focus:ring-[#221179]"
                  />
                </label>
                
                <label className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-medium text-gray-700">Push Notifications</span>
                    <p className="text-sm text-gray-500">Receive browser push notifications</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.pushNotifications}
                    onChange={(e) => handleInputChange('pushNotifications', e.target.checked)}
                    className="rounded border-gray-300 text-[#221179] focus:ring-[#221179]"
                  />
                </label>
              </div>
            </div>
          )}

          {/* Security Settings */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <div className="space-y-4">
                <label className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-medium text-gray-700">Two-Factor Authentication</span>
                    <p className="text-sm text-gray-500">Require 2FA for admin accounts</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.twoFactorAuth}
                    onChange={(e) => handleInputChange('twoFactorAuth', e.target.checked)}
                    className="rounded border-gray-300 text-[#221179] focus:ring-[#221179]"
                  />
                </label>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Session Timeout (minutes)</label>
                  <input
                    type="number"
                    value={settings.sessionTimeout}
                    onChange={(e) => handleInputChange('sessionTimeout', parseInt(e.target.value) || 30)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                    min="5"
                    max="480"
                  />
                </div>
              </div>
              
              <div className="border-t pt-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Password Policy</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Minimum Length</label>
                    <input
                      type="number"
                      value={settings.passwordPolicy.minLength}
                      onChange={(e) => handleNestedInputChange('passwordPolicy', 'minLength', parseInt(e.target.value) || 8)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                      min="6"
                      max="32"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={settings.passwordPolicy.requireUppercase}
                        onChange={(e) => handleNestedInputChange('passwordPolicy', 'requireUppercase', e.target.checked)}
                        className="rounded border-gray-300 text-[#221179] focus:ring-[#221179]"
                      />
                      <span className="ml-2 text-sm text-gray-700">Require Uppercase</span>
                    </label>
                    
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={settings.passwordPolicy.requireLowercase}
                        onChange={(e) => handleNestedInputChange('passwordPolicy', 'requireLowercase', e.target.checked)}
                        className="rounded border-gray-300 text-[#221179] focus:ring-[#221179]"
                      />
                      <span className="ml-2 text-sm text-gray-700">Require Lowercase</span>
                    </label>
                    
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={settings.passwordPolicy.requireNumbers}
                        onChange={(e) => handleNestedInputChange('passwordPolicy', 'requireNumbers', e.target.checked)}
                        className="rounded border-gray-300 text-[#221179] focus:ring-[#221179]"
                      />
                      <span className="ml-2 text-sm text-gray-700">Require Numbers</span>
                    </label>
                    
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={settings.passwordPolicy.requireSymbols}
                        onChange={(e) => handleNestedInputChange('passwordPolicy', 'requireSymbols', e.target.checked)}
                        className="rounded border-gray-300 text-[#221179] focus:ring-[#221179]"
                      />
                      <span className="ml-2 text-sm text-gray-700">Require Symbols</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Theme Settings */}
          {activeTab === 'theme' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Primary Color</label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="color"
                      value={settings.primaryColor}
                      onChange={(e) => handleInputChange('primaryColor', e.target.value)}
                      className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={settings.primaryColor}
                      onChange={(e) => handleInputChange('primaryColor', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                      placeholder="#221179"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Secondary Color</label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="color"
                      value={settings.secondaryColor}
                      onChange={(e) => handleInputChange('secondaryColor', e.target.value)}
                      className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={settings.secondaryColor}
                      onChange={(e) => handleInputChange('secondaryColor', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                      placeholder="#FFD700"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Accent Color</label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="color"
                      value={settings.accentColor}
                      onChange={(e) => handleInputChange('accentColor', e.target.value)}
                      className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={settings.accentColor}
                      onChange={(e) => handleInputChange('accentColor', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                      placeholder="#FF6B35"
                    />
                  </div>
                </div>
              </div>
              
              <div>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={settings.darkMode}
                    onChange={(e) => handleInputChange('darkMode', e.target.checked)}
                    className="rounded border-gray-300 text-[#221179] focus:ring-[#221179]"
                  />
                  <span className="ml-2 text-sm font-medium text-gray-700">Enable Dark Mode</span>
                </label>
              </div>
            </div>
          )}

          {/* SEO Settings */}
          {activeTab === 'seo' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Meta Title</label>
                <input
                  type="text"
                  value={settings.metaTitle}
                  onChange={(e) => handleInputChange('metaTitle', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                  placeholder="Your School Name - Excellence in Education"
                  maxLength={60}
                />
                <p className="text-xs text-gray-500 mt-1">{settings.metaTitle.length}/60 characters</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Meta Description</label>
                <textarea
                  value={settings.metaDescription}
                  onChange={(e) => handleInputChange('metaDescription', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                  placeholder="Brief description of your school for search engines..."
                  maxLength={160}
                />
                <p className="text-xs text-gray-500 mt-1">{settings.metaDescription.length}/160 characters</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Meta Keywords</label>
                <input
                  type="text"
                  value={settings.metaKeywords}
                  onChange={(e) => handleInputChange('metaKeywords', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                  placeholder="school, education, learning, students (comma-separated)"
                />
              </div>
            </div>
          )}

          {/* System Settings */}
          {activeTab === 'system' && (
            <div className="space-y-6">
              <div className="space-y-4">
                <label className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-medium text-gray-700">Maintenance Mode</span>
                    <p className="text-sm text-gray-500">Put the website in maintenance mode</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.maintenanceMode}
                    onChange={(e) => handleInputChange('maintenanceMode', e.target.checked)}
                    className="rounded border-gray-300 text-[#221179] focus:ring-[#221179]"
                  />
                </label>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Backup Frequency</label>
                  <select
                    value={settings.backupFrequency}
                    onChange={(e) => handleInputChange('backupFrequency', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                  >
                    <option value="hourly">Hourly</option>
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Data Retention (days)</label>
                  <input
                    type="number"
                    value={settings.dataRetention}
                    onChange={(e) => handleInputChange('dataRetention', parseInt(e.target.value) || 365)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                    min="30"
                    max="3650"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;