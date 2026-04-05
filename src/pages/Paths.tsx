import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { db, LearningPath, isDemoMode } from '../lib/firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { Clock, ChevronRight } from 'lucide-react';
import { MOCK_PATHS } from '../lib/mockData';

export default function Paths() {
  const [paths, setPaths] = useState<LearningPath[]>([]);
  const [loading, setLoading] = useState(true);

  const loadPaths = useCallback(async () => {
    if (isDemoMode) {
      setPaths(MOCK_PATHS);
      setLoading(false);
      return;
    }

    try {
      const q = query(collection(db, 'learning_paths'), orderBy('order_index'));
      const querySnapshot = await getDocs(q);

      const data = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as LearningPath[];

      if (data.length === 0) {
        // Fallback mock data for guest mode
        setPaths(MOCK_PATHS);
      } else {
        setPaths(data);
      }
    } catch (error) {
      console.error('Error loading paths:', error);
      // Fallback on error as well
      setPaths(MOCK_PATHS);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPaths();
  }, [loadPaths]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black flex items-center justify-center">
        <div className="text-cyan-400 text-xl">Loading paths...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            Choose Your <span className="bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent">Learning Path</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Select a path to begin your journey. Each path contains carefully curated challenges designed to take you from beginner to expert.
          </p>
        </div>

        {paths.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {paths.map((path) => (
              <Link
                key={path.id}
                to={`/paths/${path.id}/lecture`}
                className="group bg-gradient-to-br from-gray-800 to-gray-900 border border-cyan-500/30 rounded-2xl p-8 hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all transform hover:scale-[1.02]"
              >
                <div className="flex items-start space-x-6">
                  <div className="text-6xl">{path.icon}</div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                      {path.title}
                    </h2>
                    <p className="text-gray-400 leading-relaxed mb-4">
                      {path.description}
                    </p>
                    <div className="flex items-center space-x-6 text-sm">
                      <div className="flex items-center space-x-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: path.color }}
                        ></div>
                        <span className="text-gray-400">{path.difficulty}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-400">
                        <Clock className="w-4 h-4" />
                        <span>{path.estimated_hours}h estimated</span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-8 h-8 text-gray-600 group-hover:text-cyan-400 group-hover:translate-x-2 transition-all" />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-cyan-500/30 rounded-2xl p-12 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">No paths available yet</h3>
            <p className="text-gray-400">Learning paths are being prepared. Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  );
}
