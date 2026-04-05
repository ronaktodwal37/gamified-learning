import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { db, LearningPath, isDemoMode, LectureContent } from '../lib/firebase';
import { doc, getDoc, updateDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { CheckCircle2, XCircle, ArrowLeft, Trophy, Zap, ChevronRight, Star } from 'lucide-react';
import { MOCK_LECTURES, DEFAULT_LECTURE, MOCK_PATHS } from '../lib/mockData';

export default function Lecture() {
    const { id } = useParams(); // pathId
    const { profile, setProfile } = useAuth();
    const navigate = useNavigate();
    const [path, setPath] = useState<LearningPath | null>(null);
    const [loading, setLoading] = useState(true);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [showFeedback, setShowFeedback] = useState(false);
    const [isCorrect, setIsCorrect] = useState(false);
    const [completedQuestions, setCompletedQuestions] = useState<number[]>([]);
    const [showConfetti, setShowConfetti] = useState(false);
    const [xpEarned, setXpEarned] = useState(0);
    const [levelUp, setLevelUp] = useState(false);

    // Get lecture content based on ID
    const lecture: LectureContent = (id && MOCK_LECTURES[id]) || DEFAULT_LECTURE;
    const currentQuestion = lecture.questions[currentQuestionIndex];

    const loadPath = useCallback(async () => {
        if (!id) return;
        if (isDemoMode) {
            const mockPath = MOCK_PATHS.find(p => p.id === id) || MOCK_PATHS[0];
            setPath(mockPath);
            setLoading(false);
            return;
        }
        try {
            const docRef = doc(db, 'learning_paths', id);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                setPath({ id: docSnap.id, ...docSnap.data() } as LearningPath);
            }
        } catch (error) {
            console.error('Error loading path:', error);
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        if (id) {
            loadPath();
        }
    }, [id, loadPath]);

    const handleOptionSelect = (index: number) => {
        if (showFeedback) return;
        setSelectedOption(index);
    };

    const handleSubmitAnswer = async () => {
        if (selectedOption === null || !profile) return;

        const correct = selectedOption === currentQuestion.correctAnswer;
        setIsCorrect(correct);
        setShowFeedback(true);

        if (correct) {
            setShowConfetti(true);
            setTimeout(() => setShowConfetti(false), 3000);

            const points = 10;
            await updateXP(points);
            setXpEarned(prev => prev + points);
        }

        setCompletedQuestions(prev => [...prev, currentQuestionIndex]);
    };

    const updateXP = async (amount: number) => {
        if (!profile) return;

        const newXP = (profile.total_xp || 0) + amount;
        const newLevel = Math.floor(newXP / 1000) + 1;

        if (newLevel > profile.level) {
            setLevelUp(true);
            setTimeout(() => setLevelUp(false), 5000);
        }

        if (isDemoMode && profile) {
            // Local update for Demo Mode
            setProfile({
                ...profile,
                total_xp: newXP,
                level: newLevel,
                last_activity: new Date().toISOString()
            });
            return;
        }

        try {
            const userRef = doc(db, 'users', profile.id);
            await updateDoc(userRef, {
                total_xp: newXP,
                level: newLevel,
                last_activity: serverTimestamp()
            });
        } catch (err) {
            console.error('Error updating XP:', err);
        }
    };

    const handleNextQuestion = async () => {
        if (currentQuestionIndex < lecture.questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setSelectedOption(null);
            setShowFeedback(false);
        } else {
            // Bonus for completing all questions
            const bonus = 20;
            await updateXP(bonus);
            setXpEarned(prev => prev + bonus);

            // Mark as completed in progress collection
            if (profile && id) {
                const progressId = `${profile.id}_${id}`;
                await setDoc(doc(db, 'user_progress', progressId), {
                    user_id: profile.id,
                    path_id: id,
                    status: 'completed',
                    score: 100,
                    completed_at: serverTimestamp()
                }, { merge: true });
            }
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black flex items-center justify-center">
                <div className="text-cyan-400 text-xl font-bold animate-pulse">Loading Lecture...</div>
            </div>
        );
    }

    const isAllCompleted = completedQuestions.length === lecture.questions.length && showFeedback;

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black pb-20">
            {/* Confetti Overlay */}
            {showConfetti && (
                <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
                    <div className="confetti-container">
                        {[...Array(50)].map((_, i) => (
                            <div key={i} className={`confetti-piece bg-${['pink', 'cyan', 'yellow', 'green', 'blue'][i % 5]}-400`} style={{
                                left: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 2}s`,
                                width: `${Math.random() * 10 + 5}px`,
                                height: `${Math.random() * 10 + 5}px`,
                            }}></div>
                        ))}
                    </div>
                </div>
            )}

            {/* Level Up Animation */}
            {levelUp && (
                <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 animate-bounce">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-4 rounded-2xl shadow-2xl flex items-center space-x-4 border-4 border-white">
                        <Trophy className="w-12 h-12 text-white" />
                        <div>
                            <div className="text-white font-bold text-2xl">LEVEL UP!</div>
                            <div className="text-white/90">You reached Level {profile!.level + 1}</div>
                        </div>
                    </div>
                </div>
            )}

            <div className="max-w-6xl mx-auto px-4 pt-12">
                <button
                    onClick={() => navigate('/paths')}
                    className="flex items-center space-x-2 text-gray-400 hover:text-cyan-400 transition-colors mb-8 group"
                >
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    <span>Back to Paths</span>
                </button>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Content: Video + Info */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Video Player */}
                        <div className="relative aspect-video rounded-3xl overflow-hidden border-4 border-cyan-500/20 shadow-2xl shadow-cyan-500/10 bg-black group">
                            <iframe
                                src={`${lecture.videoUrl}?autoplay=0&rel=0&modestbranding=1`}
                                className="absolute inset-0 w-full h-full"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>

                        {/* Title and Description */}
                        <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
                            <div className="flex items-center space-x-3 mb-4">
                                <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 text-xs font-bold rounded-full border border-cyan-500/30 uppercase tracking-wider">
                                    Lecture
                                </span>
                                <span className="text-gray-500">•</span>
                                <span className="text-gray-400 text-sm">{path?.title || 'Course'}</span>
                            </div>
                            <h1 className="text-4xl font-extrabold text-white mb-6 leading-tight">
                                {lecture.title}
                            </h1>
                            <p className="text-gray-400 text-lg leading-relaxed">
                                {lecture.description}
                            </p>
                        </div>
                    </div>

                    {/* Sidebar: Quiz Section */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-8 bg-gradient-to-br from-gray-800 to-gray-900 border border-cyan-500/30 rounded-3xl p-6 shadow-xl h-fit">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
                                    <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                                    <span>Knowledge Check</span>
                                </h2>
                                <div className="flex items-center space-x-1 bg-gray-900/50 px-3 py-1 rounded-full border border-white/10">
                                    <Zap className="w-4 h-4 text-cyan-400" />
                                    <span className="text-cyan-400 font-bold">+{xpEarned} XP</span>
                                </div>
                            </div>

                            {!isAllCompleted ? (
                                <div className="space-y-6">
                                    <div className="flex items-center space-x-2 mb-2">
                                        <span className="text-gray-500 text-sm font-medium">Question {currentQuestionIndex + 1} of {lecture.questions.length}</span>
                                        <div className="flex-1 h-1 bg-gray-700 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-cyan-500 transition-all duration-300"
                                                style={{ width: `${((currentQuestionIndex + 1) / lecture.questions.length) * 100}%` }}
                                            ></div>
                                        </div>
                                    </div>

                                    <h3 className="text-xl font-bold text-white leading-tight">
                                        {currentQuestion.question}
                                    </h3>

                                    <div className="space-y-3">
                                        {currentQuestion.options.map((option, index) => (
                                            <button
                                                key={index}
                                                onClick={() => handleOptionSelect(index)}
                                                disabled={showFeedback}
                                                className={`w-full p-4 rounded-2xl text-left transition-all border-2 group relative overflow-hidden ${selectedOption === index
                                                    ? showFeedback
                                                        ? isCorrect
                                                            ? 'bg-green-500/20 border-green-500 shadow-lg shadow-green-500/20'
                                                            : 'bg-red-500/20 border-red-500 shadow-lg shadow-red-500/20'
                                                        : 'bg-cyan-500/20 border-cyan-500 shadow-lg shadow-cyan-500/20 text-white'
                                                    : 'bg-gray-900 border-white/5 text-gray-400 hover:border-white/20'
                                                    }`}
                                            >
                                                <div className="flex items-center space-x-3">
                                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${selectedOption === index ? 'bg-white text-gray-900' : 'bg-gray-800'
                                                        }`}>
                                                        {String.fromCharCode(65 + index)}
                                                    </div>
                                                    <span className="font-semibold">{option}</span>
                                                </div>
                                            </button>
                                        ))}
                                    </div>

                                    {showFeedback && (
                                        <div className={`p-4 rounded-2xl border ${isCorrect
                                            ? 'bg-green-500/10 border-green-500/30 text-green-400'
                                            : 'bg-red-500/10 border-red-500/30 text-red-400'
                                            } animate-in fade-in slide-in-from-bottom-4 duration-300`}>
                                            <div className="flex items-center space-x-2 font-bold mb-2">
                                                {isCorrect ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                                                <span>{isCorrect ? 'Correct! +10 XP' : 'Not quite right'}</span>
                                            </div>
                                            <p className="text-sm opacity-90 leading-relaxed italic">{currentQuestion.explanation}</p>
                                        </div>
                                    )}

                                    {!showFeedback ? (
                                        <button
                                            onClick={handleSubmitAnswer}
                                            disabled={selectedOption === null}
                                            className="w-full py-4 bg-gradient-to-r from-cyan-500 to-green-500 text-white rounded-2xl font-extrabold text-lg shadow-xl shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:-translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                                        >
                                            Check Answer
                                        </button>
                                    ) : (
                                        <button
                                            onClick={handleNextQuestion}
                                            className="w-full py-4 bg-white text-gray-900 rounded-2xl font-extrabold text-lg shadow-xl hover:bg-gray-100 transition-all flex items-center justify-center space-x-2"
                                        >
                                            <span>{currentQuestionIndex < lecture.questions.length - 1 ? 'Next Question' : 'Finish Quiz'}</span>
                                            <ChevronRight className="w-6 h-6" />
                                        </button>
                                    )}
                                </div>
                            ) : (
                                <div className="text-center py-8 animate-in zoom-in duration-500">
                                    <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-yellow-500/30 ring-8 ring-yellow-500/20">
                                        <Trophy className="w-12 h-12 text-white" />
                                    </div>
                                    <h3 className="text-3xl font-black text-white mb-2">Mastered!</h3>
                                    <p className="text-gray-400 mb-6">You've completed all questions and earned a bonus +20 XP!</p>

                                    <div className="bg-gray-900/50 rounded-2xl p-6 border border-white/5 mb-8">
                                        <div className="text-sm text-gray-500 uppercase tracking-widest font-bold mb-2">Session Recap</div>
                                        <div className="flex justify-around items-center">
                                            <div className="text-center">
                                                <div className="text-2xl font-black text-cyan-400">+{xpEarned}</div>
                                                <div className="text-[10px] text-gray-500">XP Gained</div>
                                            </div>
                                            <div className="h-8 w-px bg-gray-800"></div>
                                            <div className="text-center">
                                                <div className="text-2xl font-black text-green-400">100%</div>
                                                <div className="text-[10px] text-gray-500">Score</div>
                                            </div>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => navigate('/dashboard')}
                                        className="w-full py-4 bg-gradient-to-r from-cyan-500 to-green-500 text-white rounded-2xl font-extrabold text-lg shadow-xl shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all"
                                    >
                                        Return to Dashboard
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        @keyframes confetti-fall {
          0% { transform: translateY(-100vh) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
        }
        .confetti-piece {
          position: absolute;
          animation: confetti-fall 3s linear infinite;
        }
        .confetti-container {
          width: 100%;
          height: 100%;
          position: relative;
        }
      `}</style>
        </div>
    );
}
