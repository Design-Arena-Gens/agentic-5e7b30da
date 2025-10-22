'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Target, TrendingUp, Users, Bell, AlertCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

type Tab = 'commitments' | 'stats' | 'accountability' | 'notifications';

interface Commitment {
  id: string;
  name: string;
  startDate: string;
  streak: number;
  relapseCount: number;
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<Tab>('commitments');
  const [commitments, setCommitments] = useState<Commitment[]>([]);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const surveyAnswers = localStorage.getItem('surveyAnswers');
    if (surveyAnswers) {
      const answers = JSON.parse(surveyAnswers);
      const habit = answers[0] || 'Unknown habit';
      
      const existingCommitment: Commitment = {
        id: '1',
        name: habit,
        startDate: new Date().toISOString(),
        streak: 0,
        relapseCount: 0
      };
      
      setCommitments([existingCommitment]);
      
      const savedStreak = localStorage.getItem('currentStreak');
      if (savedStreak) {
        setStreak(parseInt(savedStreak));
      }
    }
  }, []);

  const handleReportSlip = () => {
    setStreak(0);
    localStorage.setItem('currentStreak', '0');
    
    setCommitments(prev => prev.map(c => ({
      ...c,
      streak: 0,
      relapseCount: c.relapseCount + 1
    })));
  };

  const mockChartData = [
    { day: 'Mon', streak: 1 },
    { day: 'Tue', streak: 2 },
    { day: 'Wed', streak: 3 },
    { day: 'Thu', streak: 4 },
    { day: 'Fri', streak: 5 },
    { day: 'Sat', streak: 6 },
    { day: 'Sun', streak: streak },
  ];

  const tabs = [
    { id: 'commitments' as Tab, label: 'Commitments', icon: Target },
    { id: 'stats' as Tab, label: 'Stats', icon: TrendingUp },
    { id: 'accountability' as Tab, label: 'Accountability', icon: Users },
    { id: 'notifications' as Tab, label: 'Notifications', icon: Bell },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-950 to-black">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,107,53,0.1),transparent_50%)]"></div>
        </div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        <header className="p-6 border-b border-white/10">
          <h1 className="text-3xl font-bold text-white">Commit</h1>
          <p className="text-gray-400 text-sm mt-1">Control is needed, not weakness.</p>
        </header>

        <div className="flex-1 p-6">
          {activeTab === 'commitments' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto space-y-6"
            >
              <div className="bg-gradient-to-br from-orange-500/20 to-purple-500/20 backdrop-blur-lg rounded-2xl p-8 border border-orange-500/50">
                <div className="text-center">
                  <h2 className="text-6xl font-bold text-white mb-2">
                    Day {streak}
                  </h2>
                  <p className="text-2xl text-gray-300 mb-6">
                    {streak === 0 ? "Start your journey" : "You're winning"}
                  </p>
                  <p className="text-lg text-gray-400 italic">
                    "Every day of control is a victory over your past self."
                  </p>
                </div>
              </div>

              {commitments.map((commitment) => (
                <div
                  key={commitment.id}
                  className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-1">
                        {commitment.name}
                      </h3>
                      <p className="text-gray-400 text-sm">
                        Started {new Date(commitment.startDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-orange-500">
                        {commitment.streak}
                      </div>
                      <div className="text-gray-400 text-sm">day streak</div>
                    </div>
                  </div>

                  <div className="w-full bg-gray-800 rounded-full h-3 mb-4">
                    <div
                      className="bg-gradient-to-r from-orange-500 to-orange-600 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min((commitment.streak / 30) * 100, 100)}%` }}
                    ></div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">
                      Relapses: {commitment.relapseCount}
                    </span>
                    <span className="text-gray-400">
                      Goal: 30 days
                    </span>
                  </div>
                </div>
              ))}

              <motion.button
                onClick={handleReportSlip}
                className="w-full bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 text-red-400 font-semibold py-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <AlertCircle size={20} />
                Report Slip
              </motion.button>
            </motion.div>
          )}

          {activeTab === 'stats' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto space-y-6"
            >
              <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-semibold text-white mb-6">
                  Weekly Progress
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={mockChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="day" stroke="#999" />
                    <YAxis stroke="#999" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1a1a1a',
                        border: '1px solid #333',
                        borderRadius: '8px'
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="streak"
                      stroke="#ff6b35"
                      strokeWidth={3}
                      dot={{ fill: '#ff6b35', r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                  <div className="text-gray-400 text-sm mb-2">Total Days Clean</div>
                  <div className="text-3xl font-bold text-white">{streak}</div>
                </div>
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                  <div className="text-gray-400 text-sm mb-2">Success Rate</div>
                  <div className="text-3xl font-bold text-green-400">
                    {commitments[0] ? Math.round((streak / (streak + commitments[0].relapseCount + 1)) * 100) : 0}%
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'accountability' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto"
            >
              <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 text-center">
                <Users className="mx-auto mb-4 text-orange-500" size={48} />
                <h3 className="text-2xl font-semibold text-white mb-4">
                  Accountability Partner
                </h3>
                <p className="text-gray-400 mb-6">
                  Connect with someone who will keep you accountable on your journey.
                </p>
                <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300">
                  Find Partner
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === 'notifications' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto space-y-4"
            >
              <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                <div className="flex items-start gap-4">
                  <Bell className="text-orange-500 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="text-white font-semibold mb-1">Morning Reminder</h4>
                    <p className="text-gray-400 text-sm">Take control again today.</p>
                    <p className="text-gray-500 text-xs mt-2">8:00 AM</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                <div className="flex items-start gap-4">
                  <Bell className="text-orange-500 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="text-white font-semibold mb-1">Evening Check-in</h4>
                    <p className="text-gray-400 text-sm">Did you win or slip today?</p>
                    <p className="text-gray-500 text-xs mt-2">9:00 PM</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        <nav className="border-t border-white/10 bg-black/50 backdrop-blur-lg">
          <div className="flex justify-around p-4">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center gap-1 transition-colors ${
                    activeTab === tab.id ? 'text-orange-500' : 'text-gray-400'
                  }`}
                >
                  <Icon size={24} />
                  <span className="text-xs">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
