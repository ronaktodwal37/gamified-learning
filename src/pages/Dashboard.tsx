import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { db, LearningPath, Challenge, UserProgress, isDemoMode } from '../lib/firebase';
import { collection, getDocs, query, where, orderBy, limit, QueryDocumentSnapshot } from 'firebase/firestore';
import { Zap, Trophy, Target, TrendingUp, Award, ChevronRight, Flame } from 'lucide-react';
import { MOCK_PATHS, MOCK_CHALLENGES } from '../lib/mockData';

export default function Dashboard() {
  const { profile } = useAuth();
  const [paths, setPaths] = useState<LearningPath[]>([]);
  const [dailyChallenges, setDailyChallenges] = useState<Challenge[]>([]);
  const [recentProgress, setRecentProgress] = useState<UserProgress[]>([]);
  const [loading, setLoading] = useState(true);

  const loadDashboardData = useCallback(async () => {
    if (isDemoMode) {
      // Immediate mock data for Demo Mode
      setPaths(MOCK_PATHS.slice(0, 2));
      setDailyChallenges(Object.values(MOCK_CHALLENGES).slice(0, 2));
      setRecentProgress([]);
      setLoading(false);
      return;
    }

    try {
      const pathsPromise = getDocs(query(collection(db, 'learning_paths'), orderBy('order_index'), limit(3)));
      const challengesPromise = getDocs(query(collection(db, 'challenges'), limit(3)));

      let progressPromise = Promise.resolve<{ docs: QueryDocumentSnapshot[] }>({ docs: [] });
      if (profile?.id) {
        progressPromise = getDocs(query(
          collection(db, 'user_progress'),
          where('user_id', '==', profile.id),
          orderBy('created_at', 'desc'),
          limit(5)
        )) as Promise<{ docs: QueryDocumentSnapshot[] }>;
      }

      const [pathsSnap, challengesSnap, progressSnap] = await Promise.all([
        pathsPromise,
        challengesPromise,
        progressPromise
      ]);

      const pathsData = pathsSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as LearningPath[];
      const challengesData = challengesSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as Challenge[];
      const progressData = progressSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as UserProgress[];

      if (pathsData.length > 0) {
        setPaths(pathsData);
      } else {
        setPaths(MOCK_PATHS.slice(0, 1));
      }

      if (challengesData.length > 0) {
        setDailyChallenges(challengesData);
      } else {
        setDailyChallenges(Object.values(MOCK_CHALLENGES));
      }

      setRecentProgress(progressData);
    } catch (error) {
      console.error('Error loading dashboard:', error);
      // Fallback on error
      setPaths(MOCK_PATHS.slice(0, 1));
      setDailyChallenges(Object.values(MOCK_CHALLENGES));
    } finally {
      setLoading(false);
    }
  }, [profile?.id]);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black flex items-center justify-center">
        <div className="text-cyan-400 text-xl">Loading...</div>
      </div>
    );
  }

  const xpProgress = profile ? (profile.total_xp % 1000) / 10 : 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Welcome back, <span className="bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent">{profile?.username}</span>
          </h1>
          <p className="text-gray-400 text-lg">Continue your journey to mastery</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-cyan-500/30 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Level Progress</h3>
              <Trophy className="w-6 h-6 text-orange-400" />
            </div>
            <div className="space-y-4">
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-4xl font-bold text-white">Level {profile?.level}</div>
                  <div className="text-sm text-gray-400 mt-1">{profile?.total_xp} XP Total</div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-cyan-400">{xpProgress.toFixed(0)}%</div>
                  <div className="text-xs text-gray-500">to next level</div>
                </div>
              </div>
              <div className="relative h-4 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan-500 to-green-500 rounded-full transition-all duration-500"
                  style={{ width: `${xpProgress}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-orange-500/30 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Daily Streak</h3>
              <Flame className="w-6 h-6 text-orange-400" />
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-orange-400">{profile?.current_streak} Days</div>
              <div className="text-sm text-gray-400">Longest: {profile?.longest_streak} days</div>
              <div className="flex space-x-1 mt-4">
                {[...Array(7)].map((_, i) => (
                  <div
                    key={i}
                    className={`flex-1 h-8 rounded ${i < (profile?.current_streak || 0) % 7
                      ? 'bg-gradient-to-t from-orange-600 to-orange-400'
                      : 'bg-gray-700'
                      }`}
                  ></div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-green-500/30 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Quick Stats</h3>
              <TrendingUp className="w-6 h-6 text-green-400" />
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Challenges Completed</span>
                <span className="text-white font-bold">{recentProgress.filter(p => p.status === 'completed').length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Active Paths</span>
                <span className="text-white font-bold">{paths.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Achievements</span>
                <span className="text-white font-bold">0</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Daily Challenges</h2>
              <Link to="/paths" className="text-cyan-400 hover:text-cyan-300 text-sm font-semibold">
                View All
              </Link>
            </div>
            <div className="space-y-4">
              {dailyChallenges.length > 0 ? (
                dailyChallenges.map((challenge) => (
                  <Link
                    key={challenge.id}
                    to={`/challenge/${challenge.id}`}
                    className="block bg-gradient-to-br from-gray-800 to-gray-900 border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/20 transition-all group"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                          {challenge.title}
                        </h3>
                        <p className="text-gray-400 text-sm mb-4">{challenge.description}</p>
                        <div className="flex items-center space-x-4">
                          <span className="inline-flex items-center space-x-1 text-sm text-yellow-400">
                            <Zap className="w-4 h-4" />
                            <span>{challenge.xp_reward} XP</span>
                          </span>
                          <span className="inline-flex items-center text-sm text-gray-500">
                            {challenge.difficulty}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="w-6 h-6 text-gray-600 group-hover:text-cyan-400 transition-colors" />
                    </div>
                  </Link>
                ))
              ) : (
                <div className="bg-gray-800 border border-gray-700 rounded-xl p-8 text-center">
                  <Target className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">No challenges available yet</p>
                  <Link to="/paths" className="text-cyan-400 hover:text-cyan-300 text-sm font-semibold mt-2 inline-block">
                    Explore learning paths
                  </Link>
                </div>
              )}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Continue Learning</h2>
              <Link to="/paths" className="text-cyan-400 hover:text-cyan-300 text-sm font-semibold">
                All Paths
              </Link>
            </div>
            <div className="space-y-4">
              {paths.length > 0 ? (
                paths.map((path) => (
                  <Link
                    key={path.id}
                    to={`/paths/${path.id}`}
                    className="block bg-gradient-to-br from-gray-800 to-gray-900 border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/20 transition-all group"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="text-4xl">{path.icon}</div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">
                          {path.title}
                        </h3>
                        <p className="text-gray-400 text-sm mb-2">{path.description}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span>{path.difficulty}</span>
                          <span>{path.estimated_hours}h</span>
                        </div>
                      </div>
                      <ChevronRight className="w-6 h-6 text-gray-600 group-hover:text-cyan-400 transition-colors" />
                    </div>
                  </Link>
                ))
              ) : (
                <div className="bg-gray-800 border border-gray-700 rounded-xl p-8 text-center">
                  <Award className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400 mb-4">Start your first learning path</p>
                  <Link
                    to="/paths"
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-green-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
                  >
                    <Target className="w-5 h-5" />
                    <span>Browse Paths</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
