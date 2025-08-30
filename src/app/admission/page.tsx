'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Download, 
  FileText, 
  Users, 
  Calendar, 
  CheckCircle, 
  Upload,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  ChevronUp,
  AlertCircle
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

// Form validation schema
const admissionSchema = z.object({
  studentName: z.string().min(2, 'Student name must be at least 2 characters'),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  classApplying: z.string().min(1, 'Please select a class'),
  gender: z.enum(['male', 'female', 'other'], { required_error: 'Please select gender' }),
  parentName: z.string().min(2, 'Parent/Guardian name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  address: z.string().min(10, 'Please enter complete address'),
  previousSchool: z.string().optional(),
  medicalConditions: z.string().optional(),
  emergencyContact: z.string().min(10, 'Emergency contact is required'),
  agreeTerms: z.boolean().refine(val => val === true, 'You must agree to terms and conditions')
});

type AdmissionFormData = z.infer<typeof admissionSchema>;

interface FAQItem {
  question: string;
  answer: string;
}

const AdmissionPage: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [applicationId, setApplicationId] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<AdmissionFormData>({
    resolver: zodResolver(admissionSchema)
  });

  const eligibilityCriteria = [
    { class: 'Class 1', ageRange: '6-7 years', documents: 'Birth Certificate, Passport Photo' },
    { class: 'Class 2-5', ageRange: '7-11 years', documents: 'Birth Certificate, Previous Report Card, Transfer Certificate' },
    { class: 'Class 6-8', ageRange: '11-14 years', documents: 'Birth Certificate, Previous Report Card, Transfer Certificate' },
    { class: 'Class 9', ageRange: '14-15 years', documents: 'Birth Certificate, Class 8 Report Card, Transfer Certificate' },
    { class: 'Class 11', ageRange: '16-17 years', documents: 'Birth Certificate, Class 10 Marksheet, Transfer Certificate' },
  ];

  const admissionSteps = [
    {
      step: 1,
      title: 'Online Registration',
      description: 'Fill out the admission form with student and parent details',
      icon: FileText
    },
    {
      step: 2,
      title: 'Document Submission',
      description: 'Upload required documents and photographs',
      icon: Upload
    },
    {
      step: 3,
      title: 'Fee Payment',
      description: 'Pay admission fee and processing charges',
      icon: CheckCircle
    },
    {
      step: 4,
      title: 'Confirmation',
      description: 'Receive admission confirmation and student ID',
      icon: Users
    },
  ];

  const faqs: FAQItem[] = [
    {
      question: 'What is the admission process timeline?',
      answer: 'Admissions typically open in January and close by March. The process includes form submission, document verification, and fee payment. Results are announced within 2 weeks of application.'
    },
    {
      question: 'What documents are required for admission?',
      answer: 'Required documents include birth certificate, previous academic records, transfer certificate (if applicable), passport-size photographs, and medical certificate.'
    },
    {
      question: 'Is there an entrance exam?',
      answer: 'For classes 6 and above, there may be a simple assessment to understand the student\'s current academic level. For primary classes, no formal exam is required.'
    },
    {
      question: 'What is the fee structure?',
      answer: 'Fee structure varies by class and includes tuition, development, and activity fees. Detailed fee structure is available in our prospectus. Payment can be made in installments.'
    },
    {
      question: 'Do you provide transportation?',
      answer: 'Yes, we provide school bus services covering major areas of Silchar. Transportation fee is separate and depends on the route distance.'
    },
    {
      question: 'What is the refund policy?',
      answer: 'Admission fee is non-refundable. However, if admission is cancelled before the academic year starts, tuition fee can be refunded as per school policy.'
    }
  ];

  const onSubmit = async (data: AdmissionFormData) => {
    setIsSubmitting(true);
    try {
      // Generate application ID
      const appId = `PSS${Date.now().toString().slice(-6)}`;
      
      // Add to Firestore
      await addDoc(collection(db, 'admissionApplications'), {
        ...data,
        applicationId: appId,
        submittedAt: new Date(),
        status: 'pending'
      });

      setApplicationId(appId);
      setSubmitSuccess(true);
      reset();
    } catch (error) {
      console.error('Error submitting application:', error);
      alert('Error submitting application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleFAQ = (index: number) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  if (submitSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-[#221179] mb-4">
              Application Submitted Successfully!
            </h1>
            <p className="text-xl text-gray-600 mb-6">
              Thank you for applying to Presidency Senior Secondary School.
            </p>
            <div className="bg-[#FEDE00] bg-opacity-20 border border-[#FEDE00] rounded-lg p-4 mb-6">
              <p className="text-[#221179] font-semibold">
                Your Application ID: <span className="text-2xl">{applicationId}</span>
              </p>
              <p className="text-gray-600 text-sm mt-2">
                Please save this ID for future reference. You will receive a confirmation email shortly.
              </p>
            </div>
            <div className="space-y-4">
              <Link href="/" className="btn-primary inline-block">
                Back to Home
              </Link>
              <p className="text-gray-600">
                For any queries, contact our admission office at{' '}
                <a href="tel:+91-3842-123456" className="text-[#221179] font-semibold">+91-3842-123456</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#221179] to-[#2d1a8a] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Admissions Open for 2024-25
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Join our community of learners and embark on a journey of academic excellence and holistic development.
          </p>
        </div>
      </section>

      {/* Eligibility Criteria */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#221179] mb-4">
              Eligibility & Age Criteria
            </h2>
            <p className="text-xl text-gray-600">
              Check the eligibility requirements for different classes
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
              <thead className="bg-[#221179] text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Class</th>
                  <th className="px-6 py-4 text-left">Age Range</th>
                  <th className="px-6 py-4 text-left">Required Documents</th>
                </tr>
              </thead>
              <tbody>
                {eligibilityCriteria.map((criteria, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-6 py-4 font-semibold text-[#221179]">{criteria.class}</td>
                    <td className="px-6 py-4 text-gray-600">{criteria.ageRange}</td>
                    <td className="px-6 py-4 text-gray-600">{criteria.documents}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#221179] mb-4">
              Admission Process
            </h2>
            <p className="text-xl text-gray-600">
              Simple 4-step process to secure your child's admission
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {admissionSteps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-[#FEDE00] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="h-8 w-8 text-[#221179]" />
                  </div>
                  <div className="bg-[#221179] text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-semibold text-[#221179] mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Downloads Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#221179] mb-8">
            Important Downloads
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <FileText className="h-12 w-12 text-[#221179] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-[#221179] mb-2">School Prospectus</h3>
              <p className="text-gray-600 mb-4">Complete information about our school, facilities, and programs</p>
              <button className="btn-secondary inline-flex items-center space-x-2">
                <Download className="h-4 w-4" />
                <span>Download PDF</span>
              </button>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <FileText className="h-12 w-12 text-[#221179] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-[#221179] mb-2">Fee Structure</h3>
              <p className="text-gray-600 mb-4">Detailed fee structure for all classes and payment options</p>
              <button className="btn-secondary inline-flex items-center space-x-2">
                <Download className="h-4 w-4" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#221179] mb-4">
              Online Admission Application
            </h2>
            <p className="text-xl text-gray-600">
              Fill out the form below to apply for admission
            </p>
          </div>
          
          <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl shadow-lg p-8">
            {/* Student Information */}
            <div className="mb-8">
              <h3 className="text-2xl font-semibold text-[#221179] mb-6 border-b border-gray-200 pb-2">
                Student Information
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Student Name *
                  </label>
                  <input
                    type="text"
                    {...register('studentName')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                    placeholder="Enter student's full name"
                  />
                  {errors.studentName && (
                    <p className="text-red-600 text-sm mt-1">{errors.studentName.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date of Birth *
                  </label>
                  <input
                    type="date"
                    {...register('dateOfBirth')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                  />
                  {errors.dateOfBirth && (
                    <p className="text-red-600 text-sm mt-1">{errors.dateOfBirth.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Class Applying For *
                  </label>
                  <select
                    {...register('classApplying')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                  >
                    <option value="">Select Class</option>
                    <option value="class-1">Class 1</option>
                    <option value="class-2">Class 2</option>
                    <option value="class-3">Class 3</option>
                    <option value="class-4">Class 4</option>
                    <option value="class-5">Class 5</option>
                    <option value="class-6">Class 6</option>
                    <option value="class-7">Class 7</option>
                    <option value="class-8">Class 8</option>
                    <option value="class-9">Class 9</option>
                    <option value="class-10">Class 10</option>
                    <option value="class-11">Class 11</option>
                    <option value="class-12">Class 12</option>
                  </select>
                  {errors.classApplying && (
                    <p className="text-red-600 text-sm mt-1">{errors.classApplying.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gender *
                  </label>
                  <select
                    {...register('gender')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.gender && (
                    <p className="text-red-600 text-sm mt-1">{errors.gender.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Parent/Guardian Information */}
            <div className="mb-8">
              <h3 className="text-2xl font-semibold text-[#221179] mb-6 border-b border-gray-200 pb-2">
                Parent/Guardian Information
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Parent/Guardian Name *
                  </label>
                  <input
                    type="text"
                    {...register('parentName')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                    placeholder="Enter parent/guardian name"
                  />
                  {errors.parentName && (
                    <p className="text-red-600 text-sm mt-1">{errors.parentName.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    {...register('email')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                    placeholder="Enter email address"
                  />
                  {errors.email && (
                    <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    {...register('phone')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                    placeholder="Enter phone number"
                  />
                  {errors.phone && (
                    <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Emergency Contact *
                  </label>
                  <input
                    type="tel"
                    {...register('emergencyContact')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                    placeholder="Emergency contact number"
                  />
                  {errors.emergencyContact && (
                    <p className="text-red-600 text-sm mt-1">{errors.emergencyContact.message}</p>
                  )}
                </div>
              </div>
              
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Complete Address *
                </label>
                <textarea
                  {...register('address')}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                  placeholder="Enter complete address"
                />
                {errors.address && (
                  <p className="text-red-600 text-sm mt-1">{errors.address.message}</p>
                )}
              </div>
            </div>

            {/* Additional Information */}
            <div className="mb-8">
              <h3 className="text-2xl font-semibold text-[#221179] mb-6 border-b border-gray-200 pb-2">
                Additional Information
              </h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Previous School (if applicable)
                  </label>
                  <input
                    type="text"
                    {...register('previousSchool')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                    placeholder="Name of previous school"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Medical Conditions/Allergies (if any)
                  </label>
                  <textarea
                    {...register('medicalConditions')}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#221179] focus:border-transparent"
                    placeholder="Please mention any medical conditions or allergies"
                  />
                </div>
              </div>
            </div>

            {/* Terms and Conditions */}
            <div className="mb-8">
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  {...register('agreeTerms')}
                  className="mt-1 h-4 w-4 text-[#221179] focus:ring-[#221179] border-gray-300 rounded"
                />
                <label className="text-sm text-gray-700">
                  I agree to the{' '}
                  <Link href="/terms" className="text-[#221179] hover:underline">
                    Terms and Conditions
                  </Link>{' '}
                  and{' '}
                  <Link href="/privacy" className="text-[#221179] hover:underline">
                    Privacy Policy
                  </Link>
                  . I understand that providing false information may result in rejection of the application.
                </label>
              </div>
              {errors.agreeTerms && (
                <p className="text-red-600 text-sm mt-1">{errors.agreeTerms.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary text-lg px-8 py-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#221179] mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Find answers to common admission queries
            </p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-lg">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 focus:outline-none"
                >
                  <span className="font-semibold text-[#221179]">{faq.question}</span>
                  {expandedFAQ === index ? (
                    <ChevronUp className="h-5 w-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-500" />
                  )}
                </button>
                {expandedFAQ === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Admission Office */}
      <section className="py-16 bg-[#221179] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-8">
            Need Help with Admission?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Our admission office is here to assist you with any queries
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <div className="bg-[#FEDE00] w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <Phone className="h-6 w-6 text-[#221179]" />
              </div>
              <h3 className="font-semibold mb-2">Phone</h3>
              <p className="text-gray-300">+91-3842-123456</p>
              <p className="text-gray-300">+91-3842-123457</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="bg-[#FEDE00] w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <Mail className="h-6 w-6 text-[#221179]" />
              </div>
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-gray-300">admissions@presidencyschool.edu.in</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="bg-[#FEDE00] w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <MapPin className="h-6 w-6 text-[#221179]" />
              </div>
              <h3 className="font-semibold mb-2">Visit Us</h3>
              <p className="text-gray-300">Mon-Fri: 9:00 AM - 4:00 PM</p>
              <p className="text-gray-300">Sat: 9:00 AM - 1:00 PM</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdmissionPage;