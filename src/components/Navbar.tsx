import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Trophy, User, LogOut, Zap } from 'lucide-react';

export default function Navbar() {
  const { user, profile, signOut } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-gray-900 border-b border-cyan-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Zap className="w-8 h-8 text-cyan-400" />
            <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent">
              Pathbound
            </span>
          </Link>

          {user && profile && (
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-4 bg-gray-800/50 px-4 py-2 rounded-lg border border-cyan-500/30">
                <div className="flex items-center space-x-2">
                  <Zap className="w-4 h-4 text-yellow-400" />
                  <span className="text-cyan-400 font-bold">{profile.total_xp} XP</span>
                </div>
                <div className="h-4 w-px bg-gray-700"></div>
                <div className="flex items-center space-x-2">
                  <Trophy className="w-4 h-4 text-orange-400" />
                  <span className="text-orange-400 font-bold">Lvl {profile.level}</span>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <Link
                  to="/dashboard"
                  className={`px-4 py-2 rounded-lg transition-all ${
                    isActive('/dashboard')
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50'
                      : 'text-gray-300 hover:text-cyan-400 hover:bg-gray-800'
                  }`}
                >
                  Dashboard
                </Link>
                <Link
                  to="/paths"
                  className={`px-4 py-2 rounded-lg transition-all ${
                    isActive('/paths')
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50'
                      : 'text-gray-300 hover:text-cyan-400 hover:bg-gray-800'
                  }`}
                >
                  Paths
                </Link>
                <Link
                  to="/leaderboard"
                  className={`px-4 py-2 rounded-lg transition-all ${
                    isActive('/leaderboard')
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50'
                      : 'text-gray-300 hover:text-cyan-400 hover:bg-gray-800'
                  }`}
                >
                  Leaderboard
                </Link>
                <button
                  onClick={signOut}
                  className="p-2 text-gray-400 hover:text-red-400 transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {!user && (
            <div className="flex items-center space-x-4">
              <Link
                to="/login"
                className="px-4 py-2 text-gray-300 hover:text-cyan-400 transition-colors"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-green-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
              >
                Start Journey
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
