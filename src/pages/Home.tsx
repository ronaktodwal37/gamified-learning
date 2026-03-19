import { Link } from 'react-router-dom';
import { Zap, Target, Trophy, TrendingUp, Users, Award, Rocket } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black text-white">
      <section className="relative overflow-hidden pt-20 pb-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/20 via-transparent to-transparent"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center space-x-2 bg-cyan-500/10 border border-cyan-500/30 px-6 py-2 rounded-full">
              <Zap className="w-5 h-5 text-cyan-400 animate-pulse" />
              <span className="text-cyan-400 font-semibold">Gamified Learning Platform</span>
            </div>

            <h1 className="text-6xl md:text-7xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-cyan-400 via-green-400 to-cyan-400 bg-clip-text text-transparent animate-gradient">
                Level Up Your
              </span>
              <br />
              <span className="text-white">Learning Journey</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Master real-world skills through gamified paths. Complete challenges, earn XP, unlock achievements, and compete with learners worldwide.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
              <Link
                to="/signup"
                className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-green-500 text-white rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all transform hover:scale-105"
              >
                <span className="flex items-center space-x-2">
                  <Rocket className="w-5 h-5" />
                  <span>Start Your Journey</span>
                </span>
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-400 to-green-400 opacity-0 group-hover:opacity-20 blur-xl transition-opacity"></div>
              </Link>

              <Link
                to="/paths"
                className="px-8 py-4 border-2 border-cyan-500/50 text-cyan-400 rounded-lg font-bold text-lg hover:bg-cyan-500/10 transition-all"
              >
                Explore Paths
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-16 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-4xl font-bold text-cyan-400">10K+</div>
                <div className="text-gray-500 mt-2">Active Learners</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-400">95%</div>
                <div className="text-gray-500 mt-2">Engagement Rate</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-400">500+</div>
                <div className="text-gray-500 mt-2">Challenges</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent">
                How It Works
              </span>
            </h2>
            <p className="text-xl text-gray-400">Your path to mastery in 4 simple steps</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: 1, title: 'Choose a Path', icon: Target, desc: 'Select from Web Dev, AI/ML, Design, and more' },
              { step: 2, title: 'Complete Challenges', icon: Zap, desc: 'Solve real-world problems and build projects' },
              { step: 3, title: 'Earn XP & Rewards', icon: Trophy, desc: 'Gain experience points and unlock badges' },
              { step: 4, title: 'Level Up', icon: TrendingUp, desc: 'Climb the leaderboard and master skills' },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-500/50 transition-all group">
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-cyan-500 to-green-500 rounded-full flex items-center justify-center font-bold text-xl shadow-lg shadow-cyan-500/50">
                    {item.step}
                  </div>
                  <div className="mt-4">
                    <item.icon className="w-12 h-12 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
                    <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent">
                Features
              </span>
            </h2>
            <p className="text-xl text-gray-400">Everything you need to level up your skills</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Zap, title: 'Gamified Learning', desc: 'XP, levels, and achievements keep you motivated', color: 'cyan' },
              { icon: Target, title: 'Skill Tracking', desc: 'Monitor your progress across different domains', color: 'green' },
              { icon: Users, title: 'Leaderboards', desc: 'Compete with learners around the world', color: 'orange' },
              { icon: Award, title: 'Real Projects', desc: 'Build portfolio-worthy projects', color: 'yellow' },
            ].map((feature, i) => (
              <div key={i} className="group">
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-cyan-500/30 rounded-xl p-8 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/20 transition-all">
                  <div className={`w-16 h-16 bg-gradient-to-br from-${feature.color}-500 to-${feature.color}-600 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-r from-cyan-900/20 to-green-900/20 border-y border-cyan-500/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold">
            Ready to <span className="bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent">Transform</span> Your Learning?
          </h2>
          <p className="text-xl text-gray-400">
            Join thousands of learners leveling up their skills today
          </p>
          <Link
            to="/signup"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-green-500 text-white rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all transform hover:scale-105"
          >
            <Rocket className="w-5 h-5" />
            <span>Start Your Journey Now</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
