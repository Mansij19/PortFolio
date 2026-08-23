import { Project, ExperienceItem, SkillCategory } from './types';
import herbcareImg from '@/assets/herbcare.jpg';
import rakshAIImg from '@/assets/rakshAI.jpg';
import bookBridgeImg from '@/assets/bookBridge.jpg';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'herbcare',
    title: 'HerbCare',
    headline: 'Weather-Based Plant Advisory & Disease Prediction System',
    description: 'A smart plant monitoring platform that identifies plant species from images, detects plant diseases, and provides weather-based treatment advice.',
    detailedDescription: 'Developed a smart plant monitoring platform that identifies plant species from uploaded images and detects plant diseases. Implemented disease prediction and recommendation modules providing preventive measures, treatment suggestions, and weather-integrated agricultural advisory.',
    tags: ['React.js', 'Flask', 'Python', 'TensorFlow', 'MongoDB', 'Open Weather API', 'JavaScript', 'Tailwind CSS'],
    features: [
      'Developed a smart plant monitoring platform identifying plant species from images and detecting plant diseases.',
      'Implemented disease prediction and recommendation modules providing preventive measures and treatment suggestions.',
      'Integrated Open Weather API for real-time agricultural advice based on current weather conditions.',
      'Utilized TensorFlow for image recognition and MongoDB for storing diagnostic histories.'
    ],
    category: 'React',
    iconName: 'dashboard',
    githubUrl: 'https://github.com/Mansij19/HERBCARE_API_FINAL',
    imageUrl: herbcareImg
  },
  {
    id: 'raksh-ai',
    title: 'Raksh AI',
    headline: 'AI-Powered Women\'s Safety Platform with Area Safety Visualization',
    description: 'An AI-powered web application that visualizes area safety using an interactive green, yellow, and red traffic-light system.',
    detailedDescription: 'Built an AI-powered web application that visualizes area safety using a Green, Yellow, and Red traffic-light system. Developed real-time safety zone analysis with interactive maps, geolocation, and location-based risk assessment.',
    tags: ['React.js', 'Node.js', 'Express.js', 'JavaScript', 'Google Maps API', 'Geolocation API', 'Tailwind CSS', 'REST APIs'],
    features: [
      'Built an AI-powered web application that visualizes area safety using a Green, Yellow, and Red traffic-light system.',
      'Developed real-time safety zone analysis with interactive maps and location-based risk assessment.',
      'Integrated Google Maps API and Geolocation API for live position tracking and hazard mapping.',
      'Created low-latency RESTful APIs using Node.js and Express.js for safety updates.'
    ],
    category: 'React',
    iconName: 'group_work',
    githubUrl: 'https://github.com/Mansij19/RAKSH_AI',
    imageUrl: rakshAIImg
  },
  {
    id: 'bookbridge',
    title: 'BookBridge',
    headline: 'Resource Sharing & Academic Materials Platform',
    description: 'A full-stack web application designed for sharing books, notes, and academic resources.',
    detailedDescription: 'Developed a full-stack web application for sharing books, notes, and academic resources. Built secure RESTful APIs for resource management, user interactions, and database operations.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript (ES6+)', 'Tailwind CSS', 'REST APIs', 'Git', 'GitHub'],
    features: [
      'Developed a full-stack web application for sharing books, notes, and academic resources.',
      'Built secure RESTful APIs for resource management, user interactions, and database operations.',
      'Integrated MongoDB for fast storage and querying of textbook metadata and notes.',
      'Designed a clean, intuitive layout with Tailwind CSS to maximize user engagement and accessibility.'
    ],
    category: 'React',
    iconName: 'shopping_cart',
    imageUrl: bookBridgeImg
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'btech',
    period: '2023 - 2027',
    role: 'Bachelor of Technology in Computer Science & Information Technology',
    company: 'Acropolis Institute of Technology and Research',
    description: 'Specializing in computer science, software development engineering principles, and database management systems.',
    highlights: [
      'CGPA: 7.49 / 10',
      'Acquired a strong foundation in core computer science subjects including Data Structures, OOPs, DBMS, and Web Technologies.'
    ],
    type: 'education'
  },
  {
    id: 'class-xii',
    period: '2022 - 2023',
    role: 'Class XII (CBSE)',
    company: 'Prestige Public School',
    description: 'Completed senior secondary education under Central Board of Secondary Education.',
    highlights: [
      'Percentage: 78.20%',
      'Focused on Mathematics, Physics, Chemistry, and Computer Science.'
    ],
    type: 'education'
  },
  {
    id: 'class-x',
    period: '2020 - 2021',
    role: 'Class X (CBSE)',
    company: 'ST. Raphael\'s H. S. School',
    description: 'Completed secondary education with honors.',
    highlights: [
      'Percentage: 88.80%',
      'Excelled in Mathematics and Science.'
    ],
    type: 'education'
  },
  {
    id: 'achievements',
    period: '2023 - Present',
    role: 'Key Achievements & Extracurricular Accomplishments',
    company: 'Academic & National Credentials',
    description: 'Recognized for technical excellence and national sports representations.',
    highlights: [
      'Completed NPTEL certifications in Object Oriented Programming and Database Management Systems.',
      'Participated in hackathons, coding contests, and technical events demonstrating collaborative problem-solving skills.',
      'Represented at the National Level in Netball, showcasing leadership, teamwork, and discipline.'
    ],
    type: 'work'
  }
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    iconName: 'language',
    summary: 'Building client-side applications with modern frameworks.',
    skills: ['React.js', 'HTML', 'Tailwind CSS'],
    detailedProficiency: [
      { name: 'React.js', level: 90 },
      { name: 'HTML', level: 95 },
      { name: 'Tailwind CSS', level: 92 }
    ]
  },
  {
    id: 'languages',
    title: 'Languages & Core',
    iconName: 'javascript',
    summary: 'Statically typed development and programming paradigms.',
    skills: ['OOP', 'C++', 'JavaScript', 'SQL'],
    detailedProficiency: [
      { name: 'OOP', level: 90 },
      { name: 'JavaScript', level: 88 },
      { name: 'C++', level: 82 },
      { name: 'SQL', level: 85 }
    ]
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    iconName: 'architecture',
    summary: 'Collaborative development environments and version control.',
    skills: ['GITHUB', 'Git', 'Node.js', 'Express.js', 'MongoDB', 'Flask'],
    detailedProficiency: [
      { name: 'GITHUB', level: 92 },
      { name: 'Git', level: 88 },
      { name: 'Node.js / Express.js', level: 80 },
      { name: 'MongoDB', level: 85 }
    ]
  }
];
