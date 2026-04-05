import { useState } from 'react';
import { db } from '../lib/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { Database, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const SEED_PATHS = [
    {
        id: 'web-dev',
        title: 'Web Development',
        description: 'Master HTML, CSS, and interactive web experiences.',
        icon: '🌐',
        difficulty: 'Beginner',
        estimated_hours: 40,
        color: '#22d3ee',
        order_index: 1
    },
    {
        id: 'python',
        title: 'Python Programming',
        description: 'Learn the most versatile language for AI and automation.',
        icon: '🐍',
        difficulty: 'Intermediate',
        estimated_hours: 60,
        color: '#facc15',
        order_index: 2
    }
];

const SEED_CHALLENGES = [
    {
        id: 'html-basics',
        path_id: 'web-dev',
        title: 'HTML Structure',
        description: 'Create a basic HTML5 boilerplate with a head, body, and a "Hello World" h1 tag.',
        difficulty: 'Easy',
        xp_reward: 50,
        level_required: 1,
        order_index: 1
    },
    {
        id: 'css-selectors',
        path_id: 'web-dev',
        title: 'CSS Selectors Master',
        description: 'Write a CSS rule to target all <p> tags that are direct children of a <div> with the class "container".',
        difficulty: 'Medium',
        xp_reward: 75,
        level_required: 1,
        order_index: 2
    },
    {
        id: 'js-loops',
        path_id: 'web-dev',
        title: 'JS Loops Challenge',
        description: 'Write a function "sumArray(arr)" that takes an array of numbers and returns their sum using a "for" loop.',
        difficulty: 'Hard',
        xp_reward: 100,
        level_required: 1,
        order_index: 3
    }
];

export default function SeedData() {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

    const handleSeed = async () => {
        setLoading(true);
        setStatus(null);
        try {
            // Seed Paths
            for (const path of SEED_PATHS) {
                await setDoc(doc(db, 'learning_paths', path.id), {
                    ...path,
                    created_at: serverTimestamp()
                });
            }

            // Seed Challenges
            for (const challenge of SEED_CHALLENGES) {
                await setDoc(doc(db, 'challenges', challenge.id), {
                    ...challenge,
                    created_at: serverTimestamp()
                });
            }

            setStatus({ type: 'success', message: 'Firestore database seeded successfully!' });
        } catch (error) {
            console.error('Seeding error:', error);
            const message = error instanceof Error ? error.message : 'Unknown error occurred';
            setStatus({ type: 'error', message: `Error seeding database: ${message}` });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black flex items-center justify-center px-4">
            <div className="max-w-md w-full bg-gradient-to-br from-gray-800 to-gray-900 border border-cyan-500/30 rounded-2xl p-8 text-center shadow-2xl">
                <div className="w-16 h-16 bg-cyan-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Database className="w-8 h-8 text-cyan-400" />
                </div>
                <h1 className="text-3xl font-bold text-white mb-4">Seed Firestore</h1>
                <p className="text-gray-400 mb-8">
                    This will populate your Firestore collections (`learning_paths` and `challenges`) with initial data.
                </p>

                {status && (
                    <div className={`mb-6 p-4 rounded-lg flex items-center space-x-3 text-left ${status.type === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/30' : 'bg-red-500/10 text-red-400 border border-red-500/30'
                        }`}>
                        {status.type === 'success' ? <CheckCircle className="w-5 h-5 flex-shrink-0" /> : <AlertCircle className="w-5 h-5 flex-shrink-0" />}
                        <span className="text-sm font-medium">{status.message}</span>
                    </div>
                )}

                <button
                    onClick={handleSeed}
                    disabled={loading}
                    className="w-full py-4 bg-gradient-to-r from-cyan-500 to-green-500 text-white rounded-xl font-bold text-lg hover:shadow-xl hover:shadow-cyan-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                    {loading ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            <span>Seeding Database...</span>
                        </>
                    ) : (
                        <>
                            <Database className="w-5 h-5" />
                            <span>Seed Initial Data</span>
                        </>
                    )}
                </button>

                <p className="mt-6 text-xs text-gray-500">
                    Note: This Page is for development purposes only.
                </p>
            </div>
        </div>
    );
}
