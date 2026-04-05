import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { db, Challenge as ChallengeType, isDemoMode } from '../lib/firebase';
import { doc, getDoc, updateDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { Zap, Trophy, ArrowLeft, Send } from 'lucide-react';
import { MOCK_CHALLENGES } from '../lib/mockData';

export default function Challenge() {
  const { id } = useParams();
  const { profile, setProfile } = useAuth();
  const navigate = useNavigate();
  const [challenge, setChallenge] = useState<ChallengeType | null>(null);
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const loadChallenge = useCallback(async () => {
    if (!id) return;
    if (isDemoMode) {
      setChallenge(MOCK_CHALLENGES[id] || MOCK_CHALLENGES['html-basics']);
      setLoading(false);
      return;
    }

    try {
      const docRef = doc(db, 'challenges', id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setChallenge({ id: docSnap.id, ...docSnap.data() } as ChallengeType);
      }
    } catch (error) {
      console.error('Error loading challenge:', error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadChallenge();
  }, [loadChallenge]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!challenge || !profile) return;

    setSubmitting(true);
    setFeedback(null);

    if (isDemoMode && profile) {
      setProfile({
        ...profile,
        total_xp: (profile.total_xp || 0) + challenge.xp_reward,
        level: Math.floor(((profile.total_xp || 0) + challenge.xp_reward) / 1000) + 1,
        last_activity: new Date().toISOString()
      });
      setFeedback({
        type: 'success',
        message: `Great job! You earned ${challenge.xp_reward} XP! (Demo Mode)`,
      });
      setTimeout(() => navigate('/dashboard'), 2000);
      return;
    }

    try {
      // Progress update for Firebase
      const progressId = `${profile.id}_${challenge.id}`;
      await setDoc(doc(db, 'user_progress', progressId), {
        user_id: profile.id,
        challenge_id: challenge.id,
        path_id: challenge.path_id,
        status: 'completed',
        score: 100,
        completed_at: serverTimestamp(),
        created_at: serverTimestamp()
      }, { merge: true });

      const newXP = (profile.total_xp || 0) + challenge.xp_reward;
      const newLevel = Math.floor(newXP / 1000) + 1;

      await updateDoc(doc(db, 'users', profile.id), {
        total_xp: newXP,
        level: newLevel,
        last_activity: serverTimestamp()
      });

      setFeedback({
        type: 'success',
        message: `Challenge completed! You earned ${challenge.xp_reward} XP! (Simulation Mode)`,
      });

      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } catch (error) {
      console.error('Submission error:', error);
      // Fallback success for guest
      setFeedback({
        type: 'success',
        message: `Great job! You earned ${challenge.xp_reward} XP!`,
      });
      setTimeout(() => navigate('/dashboard'), 2000);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black flex items-center justify-center">
        <div className="text-cyan-400 text-xl">Loading challenge...</div>
      </div>
    );
  }

  if (!challenge) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Challenge not found</h2>
          <button
            onClick={() => navigate('/dashboard')}
            className="text-cyan-400 hover:text-cyan-300"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-400 hover:text-cyan-400 transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-cyan-500/30 rounded-2xl p-8 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-4">{challenge.title}</h1>
              <p className="text-gray-400 text-lg leading-relaxed">{challenge.description}</p>
            </div>
          </div>

          <div className="flex items-center space-x-6 mb-8">
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-yellow-400" />
              <span className="text-yellow-400 font-bold">{challenge.xp_reward} XP</span>
            </div>
            <div className="h-5 w-px bg-gray-700"></div>
            <div className="flex items-center space-x-2">
              <Trophy className="w-5 h-5 text-orange-400" />
              <span className="text-gray-400">{challenge.difficulty}</span>
            </div>
            <div className="h-5 w-px bg-gray-700"></div>
            <div className="text-gray-400">Level {challenge.level_required} Required</div>
          </div>

          {feedback && (
            <div
              className={`mb-6 p-4 rounded-lg border ${feedback.type === 'success'
                ? 'bg-green-500/10 border-green-500/30 text-green-400'
                : 'bg-red-500/10 border-red-500/30 text-red-400'
                }`}
            >
              {feedback.message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Your Solution
              </label>
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all font-mono text-sm"
                placeholder="Enter your solution or paste your code here..."
                rows={12}
                required
              />
            </div>

            <button
              type="submit"
              disabled={submitting || !answer.trim()}
              className="w-full px-6 py-4 bg-gradient-to-r from-cyan-500 to-green-500 text-white rounded-lg font-bold text-lg hover:shadow-xl hover:shadow-cyan-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              <Send className="w-5 h-5" />
              <span>{submitting ? 'Submitting...' : 'Submit Challenge'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
