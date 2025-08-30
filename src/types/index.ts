export interface Faculty {
  id: string;
  name: string;
  email: string;
  phone: string;
  designation: string;
  position: string;
  subject: string;
  subjects: string[];
  department: string;
  qualification: string;
  bio: string;
  photo: string;
  image: string;
  experience: number;
  achievements?: string[];
  joinDate: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  featuredImage: string;
  author: string;
  category: 'Events' | 'Announcements' | 'Tips' | 'Academics';
  tags: string[];
  published: boolean;
  readTime: number;
  views: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: 'Academic' | 'Sports' | 'Cultural' | 'Events';
  date: string;
  location: string;
  photographer: string;
  tags?: string[];
  isPublished?: boolean;
  uploadedAt?: Date;
  uploadedBy?: string;
  createdAt?: Date;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: Date;
  time: string;
  location: string;
  imageUrl?: string;
  category: string;
  maxAttendees?: number;
  registrationRequired: boolean;
  isPublished: boolean;
  isFeatured: boolean;
  organizer: string;
  contactEmail: string;
  contactPhone: string;
  attendees?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Testimonial {
  id: string;
  name: string;
  role: 'Parent' | 'Student' | 'Alumni';
  content: string;
  photo?: string;
  rating: number;
  createdAt: Date;
}

export interface AdmissionApplication {
  id: string;
  studentName: string;
  dateOfBirth: Date;
  classApplyingFor: string;
  gender: 'Male' | 'Female' | 'Other';
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  address: string;
  previousSchool?: string;
  documents: {
    birthCertificate?: string;
    previousReportCard?: string;
    photo?: string;
  };
  status: 'Pending' | 'Approved' | 'Rejected';
  submittedAt: Date;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: 'Unread' | 'Read' | 'Replied';
  submittedAt: Date;
}

export interface SchoolStats {
  totalStudents: number;
  teacherStudentRatio: string;
  yearsOfExcellence: number;
  boardResultsPercentage: number;
}