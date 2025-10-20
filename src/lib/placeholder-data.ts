import type { Lesson, Quiz, Resource, ProgressData } from './definitions';

export const lessons: Lesson[] = [
  {
    id: '1',
    title: 'Introduction to React',
    description: 'Learn the fundamentals of React and build your first component-based application.',
    imageId: 'lesson-react',
    duration: 45,
    content: 'In this lesson, you will learn about JSX, components, props, and state. We will build a simple counter application to understand the core concepts.'
  },
  {
    id: '2',
    title: 'Advanced CSS Techniques',
    description: 'Master modern CSS with Flexbox, Grid, and custom properties for responsive layouts.',
    imageId: 'lesson-css',
    duration: 60,
    content: 'This lesson covers advanced layout techniques using Flexbox and CSS Grid. You will also learn about CSS variables (custom properties) for creating themable designs.'
  },
  {
    id: '3',
    title: 'Modern JavaScript (ES6+)',
    description: 'Explore the latest features of JavaScript including async/await, modules, and destructuring.',
    imageId: 'lesson-js',
    duration: 75,
    content: 'Dive deep into ES6+ features like arrow functions, promises, async/await, template literals, and more. This will help you write cleaner and more efficient code.'
  },
  {
    id: '4',
    title: 'Getting Started with Python',
    description: 'A beginner-friendly introduction to Python for data science and web development.',
    imageId: 'lesson-python',
    duration: 90,
    content: 'Learn Python from scratch. This lesson covers basic syntax, data types, control flow, and functions. A great starting point for aspiring developers and data scientists.'
  },
];

export const quizzes: Quiz[] = [
  {
    id: '1',
    title: 'React Fundamentals Quiz',
    lessonId: '1',
    questions: [
      {
        id: 1,
        text: 'What is JSX?',
        options: ['A JavaScript library', 'A syntax extension for JavaScript', 'A CSS preprocessor', 'A database'],
        correctAnswer: 'A syntax extension for JavaScript'
      },
      {
        id: 2,
        text: 'How do you pass data to a component from its parent?',
        options: ['Using state', 'Using props', 'Using context', 'Using refs'],
        correctAnswer: 'Using props'
      }
    ]
  },
  {
    id: '2',
    title: 'Advanced CSS Quiz',
    lessonId: '2',
    questions: [
      {
        id: 1,
        text: 'Which property is used to create a flex container?',
        options: ['display: flex', 'display: block', 'display: inline-flex', 'Both A and C'],
        correctAnswer: 'Both A and C'
      }
    ]
  }
];

export const resources: Resource[] = [
  {
    id: '1',
    title: 'React Official Docs',
    type: 'Article',
    url: 'https://react.dev/',
    description: 'The official documentation for React.',
    imageId: 'resource-blog'
  },
  {
    id: '2',
    title: 'A Complete Guide to Flexbox',
    type: 'Article',
    url: 'https://css-tricks.com/snippets/css/a-guide-to-flexbox/',
    description: 'A comprehensive guide to CSS Flexbox.',
    imageId: 'resource-blog'
  },
  {
    id: '3',
    title: 'FreeCodeCamp YouTube Channel',
    type: 'Video',
    url: 'https://www.youtube.com/c/freecodecamp',
    description: 'Tons of free, full-length programming courses.',
    imageId: 'resource-video'
  },
  {
    id: '4',
    title: 'MDN Web Docs',
    type: 'Article',
    url: 'https://developer.mozilla.org/',
    description: 'The ultimate resource for web developers.',
    imageId: 'resource-blog'
  },
  {
    id: '5',
    title: 'Can I Use...',
    type: 'Tool',
    url: 'https://caniuse.com/',
    description: 'Check browser support for frontend web technologies.',
    imageId: 'resource-tool'
  }
];

export const progressData: ProgressData[] = [
  { month: 'Jan', lessonsCompleted: 2, quizzesTaken: 1 },
  { month: 'Feb', lessonsCompleted: 4, quizzesTaken: 3 },
  { month: 'Mar', lessonsCompleted: 5, quizzesTaken: 4 },
  { month: 'Apr', lessonsCompleted: 7, quizzesTaken: 5 },
  { month: 'May', lessonsCompleted: 6, quizzesTaken: 6 },
  { month: 'Jun', lessonsCompleted: 9, quizzesTaken: 8 },
];
