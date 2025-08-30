'use client';

import React, { useState, useEffect } from 'react';
import { 
  Users, 
  GraduationCap, 
  FileText, 
  MessageSquare, 
  TrendingUp, 
  Calendar, 
  Bell, 
  Plus,
  Eye,
  Edit,
  Trash2,
  Download,
  Filter,
  Search
} from 'lucide-react';
import { collection, getDocs, query, orderBy, limit, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import Link from 'next/link';

interface DashboardStats {
  totalStudents: number;
  totalFaculty: number;
  pendingAdmissions: number;
  totalBlogs: number;
  unreadMessages: number;
  upcomingEvents: number;
}

interface RecentActivity {
  id: string;
  type: 'admission' | 'message' | 'blog' | 'event';
  title: string;
  description: string;
  timestamp: Date;
  status?: string;
}

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalStudents: 0,
    totalFaculty: 0,
    pendingAdmissions: 0,
    totalBlogs: 0,
    unreadMessages: 0,
    upcomingEvents: 0
  });
  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch stats from Firestore
      const [admissionsSnapshot, messagesSnapshot, blogsSnapshot] = await Promise.all([
        getDocs(collection(db, 'admissions')),
        getDocs(collection(db, 'contacts')),
        getDocs(collection(db, 'blogs'))
      ]);

      const pendingAdmissions = admissionsSnapshot.docs.filter(
        doc => doc.data().status === 'pending'
      ).length;

      const unreadMessages = messagesSnapshot.docs.filter(
        doc => !doc.data().read
      ).length;

      setStats({
        totalStudents: 450, // Mock data - replace with actual student count
        totalFaculty: 35,   // Mock data - replace with actual faculty count
        pendingAdmissions,
        totalBlogs: blogsSnapshot.size,
        unreadMessages,
        upcomingEvents: 8   // Mock data - replace with actual events count
      });

      // Fetch recent activities
      const activities: RecentActivity[] = [];
      
      // Recent admissions
      const recentAdmissions = await getDocs(
        query(collection(db, 'admissions'), orderBy('createdAt', 'desc'), limit(3))
      );
      recentAdmissions.docs.forEach(doc => {
        const data = doc.data();
        activities.push({
          id: doc.id,
          type: 'admission',
          title: `New admission application`,
          description: `${data.firstName} ${data.lastName} applied for ${data.grade}`,
          timestamp: data.createdAt?.toDate() || new Date(),
          status: data.status
        });
      });

      // Recent messages
      const recentMessages = await getDocs(
        query(collection(db, 'contacts'), orderBy('createdAt', 'desc'), limit(3))
      );
      recentMessages.docs.forEach(doc => {
        const data = doc.data();
        activities.push({
          id: doc.id,
          type: 'message',
          title: `New contact message`,
          description: `${data.name}: ${data.subject}`,
          timestamp: data.createdAt?.toDate() || new Date()
        });
      });

      // Sort activities by timestamp
      activities.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
      setRecentActivities(activities.slice(0, 10));

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Students',
      value: stats.totalStudents,
      icon: GraduationCap,
      color: 'bg-blue-500',
      change: '+12%',
      changeType: 'positive'
    },
    {
      title: 'Faculty Members',
      value: stats.totalFaculty,
      icon: Users,
      color: 'bg-green-500',
      change: '+2%',
      changeType: 'positive'
    },
    {
      title: 'Pending Admissions',
      value: stats.pendingAdmissions,
      icon: FileText,
      color: 'bg-yellow-500',
      change: '+5',
      changeType: 'neutral'
    },
    {
      title: 'Unread Messages',
      value: stats.unreadMessages,
      icon: MessageSquare,
      color: 'bg-red-500',
      change: '+3',
      changeType: 'neutral'
    },
    {
      title: 'Published Blogs',
      value: stats.totalBlogs,
      icon: FileText,
      color: 'bg-purple-500',
      change: '+8%',
      changeType: 'positive'
    },
    {
      title: 'Upcoming Events',
      value: stats.upcomingEvents,
      icon: Calendar,
      color: 'bg-indigo-500',
      change: '+2',
      changeType: 'positive'
    }
  ];

  const quickActions = [
    {
      title: 'Add New Student',
      description: 'Register a new student',
      href: '/admin/students/new',
      icon: Plus,
      color: 'bg-blue-500'
    },
    {
      title: 'Create Blog Post',
      description: 'Write a new blog article',
      href: '/admin/blogs/new',
      icon: FileText,
      color: 'bg-green-500'
    },
    {
      title: 'Add Faculty Member',
      description: 'Add new faculty profile',
      href: '/admin/faculty/new',
      icon: Users,
      color: 'bg-purple-500'
    },
    {
      title: 'Schedule Event',
      description: 'Create a new event',
      href: '/admin/events/new',
      icon: Calendar,
      color: 'bg-indigo-500'
    }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'admission':
        return FileText;
      case 'message':
        return MessageSquare;
      case 'blog':
        return FileText;
      case 'event':
        return Calendar;
      default:
        return Bell;
    }
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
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
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-2 text-gray-600">Welcome back! Here's what's happening at your school.</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button className="bg-[#221179] text-white px-4 py-2 rounded-lg hover:bg-[#1a0d5c] transition-colors flex items-center space-x-2">
            <Download className="h-4 w-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  <div className="flex items-center mt-2">
                    <span className={`text-sm font-medium ${
                      stat.changeType === 'positive' ? 'text-green-600' : 
                      stat.changeType === 'negative' ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {stat.change}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">from last month</span>
                  </div>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <IconComponent className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activities */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Recent Activities</h2>
                <Link href="/admin/activities" className="text-[#221179] hover:text-[#1a0d5c] text-sm font-medium">
                  View All
                </Link>
              </div>
            </div>
            <div className="p-6">
              {recentActivities.length > 0 ? (
                <div className="space-y-4">
                  {recentActivities.map((activity) => {
                    const IconComponent = getActivityIcon(activity.type);
                    return (
                      <div key={activity.id} className="flex items-start space-x-4 p-4 hover:bg-gray-50 rounded-lg transition-colors">
                        <div className="bg-gray-100 p-2 rounded-lg">
                          <IconComponent className="h-4 w-4 text-gray-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                            {activity.status && (
                              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(activity.status)}`}>
                                {activity.status}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                          <p className="text-xs text-gray-500 mt-2">
                            {activity.timestamp.toLocaleDateString()} at {activity.timestamp.toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No recent activities</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {quickActions.map((action, index) => {
                  const IconComponent = action.icon;
                  return (
                    <Link
                      key={index}
                      href={action.href}
                      className="flex items-center space-x-4 p-4 hover:bg-gray-50 rounded-lg transition-colors group"
                    >
                      <div className={`${action.color} p-2 rounded-lg group-hover:scale-110 transition-transform`}>
                        <IconComponent className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{action.title}</p>
                        <p className="text-xs text-gray-600">{action.description}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;