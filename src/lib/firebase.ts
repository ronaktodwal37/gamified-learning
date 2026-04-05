import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
    appId: import.meta.env.VITE_FIREBASE_APP_ID || ''
};

// Check if the credentials are placeholders
export const isDemoMode =
    firebaseConfig.apiKey === 'placeholder-key' ||
    firebaseConfig.projectId === 'placeholder-project-id' ||
    firebaseConfig.apiKey === '';

export const isFirebaseConfigured = true; // Always allow UI to render

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export type UserProfile = {
    id: string;
    username: string;
    total_xp: number;
    level: number;
    current_streak: number;
    longest_streak: number;
    last_activity: string;
    avatar_url?: string;
    created_at: string;
};

export type LearningPath = {
    id: string;
    title: string;
    description: string;
    icon: string;
    difficulty: string;
    estimated_hours: number;
    color: string;
    order_index: number;
    created_at: string;
};

export type Challenge = {
    id: string;
    path_id: string;
    title: string;
    description: string;
    difficulty: string;
    xp_reward: number;
    level_required: number;
    order_index: number;
    content: Record<string, unknown>;
    created_at: string;
};

export type UserProgress = {
    id: string;
    user_id: string;
    challenge_id: string;
    path_id: string;
    status: string;
    score: number;
    completed_at?: string;
    created_at: string;
};

export type Question = {
    id: number;
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
};

export type LectureContent = {
    title: string;
    videoUrl: string;
    description: string;
    questions: Question[];
};
