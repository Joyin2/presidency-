'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { 
  Calendar, 
  User, 
  Tag, 
  Clock,
  ArrowLeft,
  Share2,
  Heart,
  MessageCircle,
  BookOpen,
  Eye,
  Facebook,
  Twitter,
  Linkedin,
  Copy,
  Check
} from 'lucide-react';
import { doc, getDoc, collection, query, where, limit, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Blog } from '@/types';

const BlogPostPage: React.FC = () => {
  const params = useParams();
  const slug = params.slug as string;
  
  const [blog, setBlog] = useState<Blog | null>(null);
  const [relatedBlogs, setRelatedBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(0);
  const [copied, setCopied] = useState(false);

  // Sample blog data (in production, this would come from Firestore)
  const sampleBlogs: Blog[] = [
    {
      id: '1',
      title: 'Celebrating Academic Excellence: Our Students Shine in SEBA Board Exams 2023',
      slug: 'celebrating-academic-excellence-seba-board-exams-2023',
      content: `We are immensely proud to announce that our students have achieved outstanding results in the 2023 SEBA board examinations. With a remarkable pass percentage of 98.5%, Presidency Senior Secondary School continues to maintain its reputation for academic excellence and educational leadership.

## Outstanding Performance Across All Streams

This year's results showcase exceptional performance across all academic streams:

- **Science Stream**: 99.2% pass rate with 45% students scoring above 90%
- **Commerce Stream**: 98.8% pass rate with 38% students achieving distinction
- **Arts Stream**: 97.5% pass rate with remarkable improvement in overall scores

## Top Performers

We congratulate our top performers who have made the school proud:

1. **Priya Sharma** - Science Stream - 98.4%
2. **Rahul Kumar** - Commerce Stream - 97.8%
3. **Anjali Singh** - Arts Stream - 96.2%
4. **Vikash Patel** - Science Stream - 97.1%
5. **Meera Gupta** - Commerce Stream - 96.8%

## The Secret Behind Our Success

### Dedicated Faculty
Our experienced and qualified teachers have worked tirelessly to ensure each student receives personalized attention and guidance. Regular doubt-clearing sessions, extra classes, and one-on-one mentoring have been instrumental in achieving these results.

### Comprehensive Study Material
We provide students with well-researched study materials, practice papers, and mock tests that align with the latest curriculum and examination patterns.

### Holistic Development Approach
While academic excellence is important, we believe in the holistic development of our students. Our approach includes:

- Regular counseling sessions
- Stress management workshops
- Time management training
- Motivational seminars

### Parental Support
The unwavering support of parents has been crucial in this achievement. Regular parent-teacher meetings and transparent communication have created a supportive environment for learning.

## Looking Ahead

As we celebrate this success, we remain committed to maintaining and improving our standards. Our plans for the upcoming academic year include:

- Introduction of advanced learning technologies
- Enhanced laboratory facilities
- Expanded library resources
- Additional coaching for competitive examinations

## Message from the Principal

"These results are a testament to the hard work of our students, the dedication of our teachers, and the support of our parent community. We are not just creating academically successful students, but responsible citizens who will contribute positively to society."

*- Dr. Rajesh Sharma, Principal*

## Conclusion

This remarkable achievement motivates us to continue our pursuit of excellence in education. We thank all stakeholders - students, teachers, parents, and the management - for their collective efforts in making this success possible.

We look forward to welcoming new students who aspire to be part of our legacy of academic excellence.`,
      excerpt: 'Our students achieved an outstanding 98.5% pass rate in the 2023 SEBA board examinations, showcasing the school\'s commitment to academic excellence.',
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
      content: `Our Annual Sports Day 2023 was a spectacular display of athletic prowess, sportsmanship, and team spirit. The event, held on December 1st, 2023, brought together students, teachers, parents, and the entire school community for a day filled with excitement, competition, and celebration.

## Event Highlights

### Opening Ceremony
The day began with a grand opening ceremony featuring:
- March past by all four houses
- Lighting of the sports torch
- Oath-taking ceremony by student athletes
- Inspirational speech by our chief guest, Olympic medalist Ms. Saina Nehwal

### Track and Field Events
Students participated enthusiastically in various track and field events:

**Running Events:**
- 100m, 200m, and 400m sprints
- 800m and 1500m middle-distance races
- 4x100m relay races
- Hurdle races

**Field Events:**
- Long jump and high jump
- Shot put and discus throw
- Javelin throw

### Team Sports
The day also featured exciting team sport competitions:
- Football matches
- Basketball tournaments
- Volleyball games
- Cricket matches
- Badminton competitions

## Record-Breaking Performances

Several school records were broken during the event:

1. **Arjun Patel** (Class XII) - New 100m record: 11.2 seconds
2. **Priya Singh** (Class XI) - New long jump record: 5.8 meters
3. **Vikash Kumar** (Class X) - New shot put record: 14.5 meters

## House Competition Results

The inter-house competition was fierce, with all four houses giving their best:

1. **Red House (Agni)** - 450 points - Champions
2. **Blue House (Vayu)** - 420 points - Runners-up
3. **Green House (Prithvi)** - 395 points - Third place
4. **Yellow House (Jal)** - 380 points - Fourth place

## Special Recognition

### Best Athlete Awards
- **Boys**: Arjun Patel (Class XII)
- **Girls**: Priya Singh (Class XI)

### Sportsmanship Awards
- **Boys**: Rahul Sharma (Class IX)
- **Girls**: Anjali Gupta (Class X)

## Parent and Community Participation

The event saw enthusiastic participation from parents and the local community:
- Parent-teacher relay race
- Community tug-of-war
- Alumni sports exhibition

## Health and Safety Measures

We ensured the highest standards of health and safety:
- Medical team on standby
- Proper hydration stations
- Safety equipment for all events
- COVID-19 protocols followed

## Closing Ceremony

The day concluded with a beautiful closing ceremony featuring:
- Prize distribution
- Cultural performances
- Vote of thanks
- National anthem

## Impact and Learning

Beyond the competition, Sports Day 2023 taught our students valuable life lessons:
- **Teamwork**: Working together towards common goals
- **Perseverance**: Never giving up, even when facing challenges
- **Fair Play**: Respecting opponents and following rules
- **Leadership**: Taking initiative and motivating others
- **Health Awareness**: Understanding the importance of physical fitness

## Looking Forward

The success of Sports Day 2023 motivates us to continue promoting sports and physical education. Our plans for the next year include:
- Upgrading sports facilities
- Introducing new sports disciplines
- Organizing inter-school competitions
- Providing specialized coaching for talented athletes

## Gratitude

We extend our heartfelt gratitude to:
- All participating students for their enthusiasm
- Teachers and staff for their dedication
- Parents for their support and encouragement
- Volunteers who helped organize the event
- Our chief guest Ms. Saina Nehwal for inspiring our students

Sports Day 2023 will be remembered as a day that celebrated not just athletic achievement, but the spirit of unity, determination, and excellence that defines our school community.`,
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
      content: `In today's rapidly evolving digital landscape, education is undergoing a revolutionary transformation. At Presidency Senior Secondary School, we have embraced innovative teaching methods that seamlessly integrate technology into the learning process, creating an engaging and effective educational environment for our students.

## The Digital Revolution in Education

The integration of technology in education is not just a trend; it's a necessity in preparing our students for the future. We recognize that today's learners are digital natives who respond well to interactive and multimedia-rich learning experiences.

### Our Technology Infrastructure

**Smart Classrooms**
- Interactive whiteboards in every classroom
- High-speed internet connectivity
- Audio-visual systems for multimedia presentations
- Document cameras for real-time demonstrations

**Computer Laboratory**
- 50 modern computers with latest software
- Programming environments for coding classes
- Design software for creative projects
- Internet access for research activities

**Digital Library**
- E-books and digital resources
- Online databases and journals
- Virtual reality learning modules
- Multimedia learning materials

## Innovative Teaching Approaches

### 1. Blended Learning Model

We have implemented a blended learning approach that combines:
- Traditional face-to-face instruction
- Online learning modules
- Interactive digital content
- Self-paced learning opportunities

### 2. Flipped Classroom Method

In our flipped classrooms:
- Students access lecture materials online before class
- Classroom time is used for discussions and problem-solving
- Teachers act as facilitators and mentors
- Students engage in collaborative learning activities

### 3. Project-Based Learning

Our project-based approach includes:
- Real-world problem-solving projects
- Cross-curricular integration
- Technology tools for research and presentation
- Collaborative online platforms

### 4. Gamification

We use gamification to make learning more engaging:
- Educational games and simulations
- Achievement badges and leaderboards
- Interactive quizzes and challenges
- Virtual rewards and recognition systems

## Subject-Specific Technology Integration

### Mathematics
- Graphing calculators and mathematical software
- Interactive geometry applications
- Statistical analysis tools
- Online problem-solving platforms

### Science
- Virtual laboratory experiments
- 3D molecular modeling software
- Simulation tools for physics concepts
- Digital microscopes and sensors

### Language Arts
- Digital storytelling tools
- Online collaborative writing platforms
- Grammar and vocabulary apps
- Multimedia presentation software

### Social Studies
- Virtual field trips and historical simulations
- Interactive maps and timelines
- Documentary creation tools
- Online research databases

### Arts and Music
- Digital art creation software
- Music composition applications
- Video editing tools
- Online galleries and portfolios

## Benefits of Technology Integration

### For Students
- **Enhanced Engagement**: Interactive content keeps students motivated
- **Personalized Learning**: Adaptive technologies cater to individual needs
- **21st Century Skills**: Development of digital literacy and technical skills
- **Collaboration**: Online platforms facilitate teamwork and communication
- **Accessibility**: Learning materials available anytime, anywhere

### For Teachers
- **Efficient Lesson Planning**: Digital resources and templates
- **Real-time Assessment**: Immediate feedback through online tools
- **Professional Development**: Access to online training and resources
- **Data-Driven Instruction**: Analytics to track student progress
- **Creative Teaching**: Multimedia tools for innovative lesson delivery

### For Parents
- **Transparency**: Online portals for tracking student progress
- **Communication**: Digital platforms for teacher-parent interaction
- **Home Support**: Access to learning materials for home reinforcement
- **Engagement**: Involvement in digital learning activities

## Challenges and Solutions

### Digital Divide
**Challenge**: Not all students have equal access to technology at home
**Solution**: 
- Device lending program for students in need
- After-school computer lab access
- Partnerships with local organizations for internet access

### Teacher Training
**Challenge**: Ensuring all teachers are comfortable with new technologies
**Solution**:
- Regular professional development workshops
- Peer mentoring programs
- Gradual implementation of new tools
- Ongoing technical support

### Screen Time Concerns
**Challenge**: Balancing digital and traditional learning methods
**Solution**:
- Structured screen time guidelines
- Regular breaks and physical activities
- Emphasis on hands-on learning experiences
- Outdoor education programs

## Success Stories

### Case Study 1: Virtual Science Fair
During the pandemic, we successfully conducted a virtual science fair where students:
- Created digital presentations of their projects
- Participated in online judging sessions
- Engaged with peers through video conferences
- Received feedback through digital platforms

### Case Study 2: Global Classroom Connections
Our students participated in virtual exchanges with schools from different countries:
- Cultural exchange programs via video calls
- Collaborative projects on global issues
- Language practice with native speakers
- International perspective on various subjects

## Future Plans

### Artificial Intelligence Integration
- AI-powered tutoring systems
- Personalized learning pathways
- Automated assessment tools
- Predictive analytics for student success

### Virtual and Augmented Reality
- Immersive learning experiences
- Virtual field trips to historical sites
- 3D visualization of complex concepts
- Interactive simulations and experiments

### Internet of Things (IoT)
- Smart classroom environments
- Automated attendance systems
- Environmental monitoring for optimal learning conditions
- Connected devices for seamless learning experiences

## Conclusion

The integration of technology in education at Presidency Senior Secondary School represents our commitment to preparing students for the digital future. By embracing innovative teaching methods and cutting-edge technologies, we are not just keeping pace with educational trends but setting new standards for excellence in learning.

Our approach ensures that technology serves as a tool to enhance human connection, creativity, and critical thinking rather than replacing these essential elements of education. As we continue to evolve and adapt, we remain focused on our core mission: providing every student with the knowledge, skills, and confidence they need to succeed in an increasingly digital world.

The future of education is here, and we are proud to be at the forefront of this exciting transformation.`,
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
    }
  ];

  useEffect(() => {
    // In production, fetch blog by slug from Firestore
    // For now, find from sample data
    const foundBlog = sampleBlogs.find(b => b.slug === slug);
    if (foundBlog) {
      setBlog(foundBlog);
      setLikes(Math.floor(Math.random() * 50) + 10); // Random likes for demo
      
      // Get related blogs (same category, excluding current)
      const related = sampleBlogs
        .filter(b => b.category === foundBlog.category && b.id !== foundBlog.id)
        .slice(0, 3);
      setRelatedBlogs(related);
    }
    setLoading(false);
  }, [slug]);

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

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Events': return 'bg-blue-100 text-blue-800';
      case 'Announcements': return 'bg-green-100 text-green-800';
      case 'Tips': return 'bg-purple-100 text-purple-800';
      case 'Academics': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleLike = () => {
    setLiked(!liked);
    setLikes(prev => liked ? prev - 1 : prev + 1);
  };

  const handleShare = async (platform: string) => {
    const url = window.location.href;
    const title = blog?.title || '';
    
    switch (platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`, '_blank');
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'copy':
        try {
          await navigator.clipboard.writeText(url);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch (err) {
          console.error('Failed to copy URL:', err);
        }
        break;
    }
  };

  const formatContent = (content: string) => {
    // Simple markdown-like formatting
    return content
      .split('\n\n')
      .map((paragraph, index) => {
        if (paragraph.startsWith('## ')) {
          return (
            <h2 key={index} className="text-2xl font-bold text-[#221179] mt-8 mb-4">
              {paragraph.replace('## ', '')}
            </h2>
          );
        }
        if (paragraph.startsWith('### ')) {
          return (
            <h3 key={index} className="text-xl font-semibold text-[#221179] mt-6 mb-3">
              {paragraph.replace('### ', '')}
            </h3>
          );
        }
        if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
          return (
            <p key={index} className="font-semibold text-gray-800 mb-4">
              {paragraph.replace(/\*\*/g, '')}
            </p>
          );
        }
        if (paragraph.startsWith('- ')) {
          const items = paragraph.split('\n').filter(item => item.startsWith('- '));
          return (
            <ul key={index} className="list-disc list-inside mb-4 space-y-2">
              {items.map((item, itemIndex) => (
                <li key={itemIndex} className="text-gray-700">
                  {item.replace('- ', '')}
                </li>
              ))}
            </ul>
          );
        }
        if (paragraph.match(/^\d+\./)) {
          const items = paragraph.split('\n').filter(item => item.match(/^\d+\./));
          return (
            <ol key={index} className="list-decimal list-inside mb-4 space-y-2">
              {items.map((item, itemIndex) => (
                <li key={itemIndex} className="text-gray-700">
                  {item.replace(/^\d+\.\s*/, '')}
                </li>
              ))}
            </ol>
          );
        }
        if (paragraph.startsWith('*') && paragraph.endsWith('*')) {
          return (
            <p key={index} className="italic text-gray-600 text-center mb-4 border-l-4 border-[#221179] pl-4">
              {paragraph.replace(/\*/g, '')}
            </p>
          );
        }
        return (
          <p key={index} className="text-gray-700 mb-4 leading-relaxed">
            {paragraph}
          </p>
        );
      });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#221179]"></div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-600 mb-2">Blog Post Not Found</h1>
          <p className="text-gray-500 mb-6">The blog post you're looking for doesn't exist.</p>
          <Link 
            href="/blogs"
            className="inline-flex items-center bg-[#221179] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1a0d5c] transition-colors"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            Back to Blogs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link 
            href="/blogs"
            className="inline-flex items-center text-[#221179] hover:text-[#1a0d5c] transition-colors"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            Back to Blogs
          </Link>
        </div>
      </div>

      {/* Article Header */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category and Meta */}
        <div className="mb-6">
          <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getCategoryColor(blog.category)} mb-4`}>
            {blog.category}
          </span>
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#221179] mb-6 leading-tight">
            {blog.title}
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            {blog.excerpt}
          </p>
          
          {/* Author and Meta Info */}
          <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8">
            <div className="flex items-center space-x-2">
              <User className="h-5 w-5" />
              <span className="font-medium">{blog.author}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>{formatDate(blog.createdAt)}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5" />
              <span>{getReadingTime(blog.content)}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Eye className="h-5 w-5" />
              <span>{Math.floor(Math.random() * 500) + 100} views</span>
            </div>
          </div>
        </div>

        {/* Featured Image */}
        <div className="relative h-64 md:h-96 bg-gray-200 rounded-xl overflow-hidden mb-12">
          <div className="absolute inset-0 flex items-center justify-center">
            <BookOpen className="h-24 w-24 text-gray-400" />
          </div>
        </div>

        {/* Social Actions */}
        <div className="flex items-center justify-between mb-12 p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-4">
            <button 
              onClick={handleLike}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                liked ? 'bg-red-100 text-red-600' : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Heart className={`h-5 w-5 ${liked ? 'fill-current' : ''}`} />
              <span>{likes}</span>
            </button>
            
            <button className="flex items-center space-x-2 px-4 py-2 bg-white text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
              <MessageCircle className="h-5 w-5" />
              <span>Comment</span>
            </button>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600 mr-2">Share:</span>
            <button 
              onClick={() => handleShare('facebook')}
              className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Facebook className="h-4 w-4" />
            </button>
            <button 
              onClick={() => handleShare('twitter')}
              className="p-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors"
            >
              <Twitter className="h-4 w-4" />
            </button>
            <button 
              onClick={() => handleShare('linkedin')}
              className="p-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </button>
            <button 
              onClick={() => handleShare('copy')}
              className="p-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none">
          {formatContent(blog.content)}
        </div>

        {/* Tags */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <h3 className="text-lg font-semibold text-[#221179] mb-4">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {blog.tags.map((tag, index) => (
              <span 
                key={index}
                className="inline-flex items-center px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full hover:bg-gray-200 transition-colors cursor-pointer"
              >
                <Tag className="h-3 w-3 mr-1" />
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {relatedBlogs.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-[#221179] mb-8 text-center">
              Related Articles
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {relatedBlogs.map((relatedBlog) => (
                <article 
                  key={relatedBlog.id} 
                  className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
                >
                  <div className="relative h-48 bg-gray-200">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <BookOpen className="h-12 w-12 text-gray-400" />
                    </div>
                    <div className="absolute top-3 left-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getCategoryColor(relatedBlog.category)}`}>
                        {relatedBlog.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-[#221179] mb-3 line-clamp-2 group-hover:text-[#1a0d5c] transition-colors">
                      <Link href={`/blogs/${relatedBlog.slug}`}>
                        {relatedBlog.title}
                      </Link>
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {relatedBlog.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{relatedBlog.author}</span>
                      <span>{formatDate(relatedBlog.createdAt)}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Call to Action */}
      <section className="py-16 bg-[#221179] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Stay Connected
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Don't miss out on our latest news and updates
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/blogs"
              className="bg-[#FEDE00] text-[#221179] px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
            >
              Read More Articles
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

export default BlogPostPage;