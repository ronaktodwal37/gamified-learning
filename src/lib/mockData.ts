import { LearningPath, Challenge, LectureContent } from './firebase';

export const MOCK_PATHS: LearningPath[] = [
    {
        id: 'web-dev',
        title: 'Web Development',
        description: 'Master HTML, CSS, and interactive web experiences.',
        icon: '🌐',
        difficulty: 'Beginner',
        estimated_hours: 40,
        color: '#22d3ee',
        order_index: 1,
        created_at: new Date().toISOString()
    },
    {
        id: 'react-mastery',
        title: 'React Mastery',
        description: 'Build modern applications with hooks and components.',
        icon: '⚛️',
        difficulty: 'Intermediate',
        estimated_hours: 60,
        color: '#61dafb',
        order_index: 2,
        created_at: new Date().toISOString()
    },
    {
        id: 'python',
        title: 'Python Programming',
        description: 'Learn the most versatile language for AI and automation.',
        icon: '🐍',
        difficulty: 'Intermediate',
        estimated_hours: 60,
        color: '#facc15',
        order_index: 3,
        created_at: new Date().toISOString()
    }
];

export const MOCK_CHALLENGES: Record<string, Challenge> = {
    'html-basics': {
        id: 'html-basics',
        path_id: 'web-dev',
        title: 'HTML Structure',
        description: 'Create a basic HTML5 boilerplate with a head, body, and a "Hello World" h1 tag. Focus on proper indentation and tag closing.',
        xp_reward: 50,
        difficulty: 'Easy',
        level_required: 1,
        order_index: 1,
        content: {},
        created_at: new Date().toISOString()
    },
    'css-selectors': {
        id: 'css-selectors',
        path_id: 'web-dev',
        title: 'CSS Selectors Master',
        description: 'Write a CSS rule to target all <p> tags that are direct children of a <div> with the class "container", and set their color to blue.',
        xp_reward: 75,
        difficulty: 'Medium',
        level_required: 1,
        order_index: 2,
        content: {},
        created_at: new Date().toISOString()
    },
    'js-loops': {
        id: 'js-loops',
        path_id: 'web-dev',
        title: 'JS Loops Challenge',
        description: 'Write a function "sumArray(arr)" that takes an array of numbers and returns their sum using a "for" loop. Do not use built-in array methods like reduce.',
        xp_reward: 100,
        difficulty: 'Hard',
        level_required: 1,
        order_index: 3,
        content: {},
        created_at: new Date().toISOString()
    }
};

export const MOCK_LECTURES: Record<string, LectureContent> = {
    'web-dev': {
        title: 'Modern Web Development Mastery',
        videoUrl: 'https://www.youtube.com/embed/qz0aGYrrlhU',
        description: 'Master the core concepts of web development. In this session, we dive deep into Semantic HTML, CSS Architecture, and the modern web ecosystem.',
        questions: [
            {
                id: 1,
                question: 'Which HTML5 element is specifically designed for the main navigation links of a website?',
                options: ['<navigation>', '<nav>', '<links>', '<menu>'],
                correctAnswer: 1,
                explanation: 'The <nav> element represents a section of a page whose purpose is to provide navigation links.'
            },
            {
                id: 2,
                question: 'What does the "C" in CSS stand for?',
                options: ['Central', 'Cascading', 'Creative', 'Complex'],
                correctAnswer: 1,
                explanation: 'CSS stands for Cascading Style Sheets. "Cascading" refers to the way selectors and their relevant declarations are combined.'
            }
        ]
    },
    'python': {
        title: 'Python for Beginners & Beyond',
        videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw',
        description: 'Join us as we explore the versatility of Python. We cover basic syntax, data types, and why Python is the leading language for AI and automation.',
        questions: [
            {
                id: 1,
                question: 'How do you create a variable with the numeric value 5 in Python?',
                options: ['x = 5', 'int x = 5', 'var x = 5', 'num x = 5'],
                correctAnswer: 0,
                explanation: 'Python is dynamically typed, so you simply assign a value to a name to create a variable.'
            }
        ]
    },
    'react-mastery': {
        title: 'React Mastery: Components & Hooks',
        videoUrl: 'https://www.youtube.com/embed/SqcY0GlETPk',
        description: 'Dive deep into React. Learn how to build scalable applications with modern React features.',
        questions: [
            {
                id: 1,
                question: 'What is the purpose of the useEffect hook?',
                options: ['To manage state', 'To perform side effects', 'To handle routing', 'To style components'],
                correctAnswer: 1,
                explanation: 'The useEffect hook allows you to perform side effects in functional components.'
            }
        ]
    }
};

export const DEFAULT_LECTURE: LectureContent = {
    title: 'Introduction to Universal Tech Concepts',
    videoUrl: 'https://www.youtube.com/embed/zOjov-2OZ0E',
    description: 'A foundational overview of computer science principles applicable across all specializations.',
    questions: [
        {
            id: 1,
            question: 'In programming, what is an algorithm?',
            options: [
                'A type of physical hardware',
                'A step-by-step procedure for solving a problem',
                'A collection of cloud servers',
                'A specific programming language'
            ],
            correctAnswer: 1,
            explanation: 'An algorithm is a finite set of instructions for performing a task or solving a problem.'
        }
    ]
};
