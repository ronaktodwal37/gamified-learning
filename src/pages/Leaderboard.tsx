import { useEffect, useState, useCallback } from 'react';
import { db, UserProfile, isDemoMode } from '../lib/firebase';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';
import { Trophy, Medal, Award, Zap } from 'lucide-react';

export default function Leaderboard() {
  const { profile } = useAuth();
  const [topUsers, setTopUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);

  const loadLeaderboard = useCallback(async () => {
    if (isDemoMode) {
      const mockUsers: UserProfile[] = [
        {
          id: 'demo-1',
          username: 'MasterCoder',
          total_xp: 5000,
          level: 10,
          current_streak: 15,
          longest_streak: 20,
          created_at: new Date().toISOString(),
          last_activity: new Date().toISOString()
        },
        {
          id: 'demo-2',
          username: 'LearningPro',
          total_xp: 3500,
          level: 7,
          current_streak: 8,
          longest_streak: 10,
          created_at: new Date().toISOString(),
          last_activity: new Date().toISOString()
        },
        {
          id: 'guest-user',
          username: profile?.username || 'Guest Learner',
          total_xp: profile?.total_xp || 1250,
          level: profile?.level || 2,
          current_streak: profile?.current_streak || 3,
          longest_streak: profile?.longest_streak || 5,
          created_at: new Date().toISOString(),
          last_activity: new Date().toISOString()
        }
      ];
      setTopUsers(mockUsers);
      setLoading(false);
      return;
    }

    try {
      const q = query(
        collection(db, 'users'),
        orderBy('total_xp', 'desc'),
        limit(50)
      );

      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as UserProfile[];

      setTopUsers(data);
    } catch (error) {
      console.error('Error loading leaderboard:', error);
    } finally {
      setLoading(false);
    }
  }, [profile]);

  useEffect(() => {
    loadLeaderboard();
  }, [loadLeaderboard]);

  const getMedalIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-8 h-8 text-yellow-400" />;
      case 2:
        return <Medal className="w-8 h-8 text-gray-300" />;
      case 3:
        return <Medal className="w-8 h-8 text-orange-600" />;
      default:
        return <div className="w-8 h-8 flex items-center justify-center text-gray-500 font-bold">{rank}</div>;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black flex items-center justify-center">
        <div className="text-cyan-400 text-xl">Loading leaderboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent">
              Leaderboard
            </span>
          </h1>
          <p className="text-xl text-gray-400">Top learners on their journey to mastery</p>
        </div>

        {topUsers.length > 0 && (
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {topUsers.slice(0, 3).map((user, index) => (
              <div
                key={user.id}
                className={`bg-gradient-to-br from-gray-800 to-gray-900 border rounded-2xl p-8 text-center ${index === 0
                  ? 'border-yellow-400/50 shadow-2xl shadow-yellow-400/20 md:order-2'
                  : index === 1
                    ? 'border-gray-300/50 md:order-1'
                    : 'border-orange-600/50 md:order-3'
                  }`}
              >
                <div className="flex justify-center mb-4">{getMedalIcon(index + 1)}</div>
                <h3 className="text-2xl font-bold text-white mb-2">{user.username}</h3>
                <div className="flex items-center justify-center space-x-2 text-cyan-400 mb-2">
                  <Zap className="w-5 h-5" />
                  <span className="text-xl font-bold">{user.total_xp} XP</span>
                </div>
                <div className="text-gray-400">Level {user.level}</div>
              </div>
            ))}
          </div>
        )}

        <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-cyan-500/30 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-900/50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Rank</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Player</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-400">Level</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-400">Total XP</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-400">Streak</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {topUsers.map((user, index) => (
                  <tr
                    key={user.id}
                    className={`hover:bg-gray-900/50 transition-colors ${user.id === profile?.id ? 'bg-cyan-500/10 border-l-4 border-cyan-500' : ''
                      }`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        {index < 3 ? (
                          getMedalIcon(index + 1)
                        ) : (
                          <div className="w-8 h-8 flex items-center justify-center text-gray-500 font-bold">
                            {index + 1}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-green-500 rounded-full flex items-center justify-center text-white font-bold">
                          {user.username.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-semibold text-white">
                            {user.username}
                            {user.id === profile?.id && (
                              <span className="ml-2 text-xs text-cyan-400">(You)</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Award className="w-4 h-4 text-orange-400" />
                        <span className="font-bold text-orange-400">{user.level}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Zap className="w-4 h-4 text-yellow-400" />
                        <span className="font-bold text-cyan-400">{user.total_xp}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-orange-400 font-bold">{user.current_streak} days</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {topUsers.length === 0 && (
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-cyan-500/30 rounded-2xl p-12 text-center">
            <Trophy className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">No rankings yet</h3>
            <p className="text-gray-400">Be the first to start your learning journey!</p>
          </div>
        )}
      </div>
    </div>
  );
}
