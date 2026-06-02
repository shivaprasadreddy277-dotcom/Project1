'use client';

import { useState } from 'react';
import { getTopics, getJournalEntries, getStudyStreak, checkAndUnlockAchievements } from '@/lib/store';
import { Achievement, Topic, JournalEntry, StudyStreak } from '@/lib/types';
import { Flame, Clock, BookOpen, Trophy, TrendingUp } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts';

const PIE_COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f97316', '#22c55e', '#06b6d4', '#eab308', '#f43f5e'];

function getInitialAnalytics() {
  if (typeof window === 'undefined') {
    return {
      streak: { currentStreak: 0, longestStreak: 0, lastStudyDate: null } as StudyStreak,
      topics: [] as Topic[],
      entries: [] as JournalEntry[],
      achievements: [] as Achievement[],
    };
  }
  return {
    streak: getStudyStreak(),
    topics: getTopics(),
    entries: getJournalEntries(),
    achievements: checkAndUnlockAchievements(),
  };
}

export default function Analytics() {
  const [data] = useState(getInitialAnalytics);
  const { streak, topics, entries, achievements } = data;

  const totalHours = entries.reduce((sum, e) => sum + e.hoursStudied, 0);
  const totalTopics = topics.length;
  const completedTopics = topics.filter(t => t.status === 'completed' || t.status === 'mastered').length;

  const weeklyData = getWeeklyData(entries);
  const topicDistribution = getTopicDistribution(entries, topics);
  const unlockedAchievements = achievements.filter(a => a.unlockedAt);
  const lockedAchievements = achievements.filter(a => !a.unlockedAt);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">Analytics & Achievements</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon={Flame} label="Current Streak" value={`${streak.currentStreak} days`} color="text-orange-500" />
        <StatCard icon={Clock} label="Total Hours" value={`${totalHours.toFixed(1)}h`} color="text-blue-500" />
        <StatCard icon={BookOpen} label="Topics" value={`${completedTopics}/${totalTopics}`} color="text-green-500" />
        <StatCard icon={TrendingUp} label="Longest Streak" value={`${streak.longestStreak} days`} color="text-purple-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-5 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Weekly Study Hours</h3>
          {weeklyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={weeklyData}>
                <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="#9ca3af" />
                <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{ background: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                />
                <Bar dataKey="hours" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-sm text-gray-400 text-center py-8">No data yet. Start logging study sessions!</p>
          )}
        </div>

        <div className="p-5 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Subject Distribution</h3>
          {topicDistribution.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={topicDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="hours"
                >
                  {topicDistribution.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-sm text-gray-400 text-center py-8">No topic data yet</p>
          )}
          {topicDistribution.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {topicDistribution.map((item, i) => (
                <span key={item.name} className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }} />
                  {item.name}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="p-5 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Trophy className="w-4 h-4 text-yellow-500" /> Achievements
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {unlockedAchievements.map(a => (
            <div key={a.id} className="p-3 bg-yellow-50 dark:bg-yellow-500/10 rounded-lg text-center border border-yellow-200 dark:border-yellow-800/30">
              <div className="text-2xl mb-1">{a.icon}</div>
              <div className="text-xs font-medium text-gray-900 dark:text-white">{a.name}</div>
              <div className="text-xs text-gray-500 mt-0.5">{a.description}</div>
            </div>
          ))}
          {lockedAchievements.map(a => (
            <div key={a.id} className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg text-center border border-gray-200 dark:border-gray-700 opacity-50">
              <div className="text-2xl mb-1 grayscale">{a.icon}</div>
              <div className="text-xs font-medium text-gray-500">{a.name}</div>
              <div className="text-xs text-gray-400 mt-0.5">{a.condition}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }: { icon: React.ElementType; label: string; value: string; color: string }) {
  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
      <Icon className={`w-5 h-5 ${color} mb-2`} />
      <div className="text-lg font-bold text-gray-900 dark:text-white">{value}</div>
      <div className="text-xs text-gray-500">{label}</div>
    </div>
  );
}

function getWeeklyData(entries: JournalEntry[]) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const now = new Date();
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - now.getDay());
  weekStart.setHours(0, 0, 0, 0);

  return days.map((day, i) => {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + i);
    const dateStr = date.toISOString().split('T')[0];
    const dayEntries = entries.filter(e => e.date === dateStr);
    const hours = dayEntries.reduce((sum, e) => sum + e.hoursStudied, 0);
    return { day, hours };
  });
}

function getTopicDistribution(entries: JournalEntry[], topics: Topic[]) {
  const topicHours: Record<string, number> = {};
  entries.forEach(e => {
    const name = e.topicId ? (topics.find(t => t.id === e.topicId)?.name || 'Unknown') : 'General';
    topicHours[name] = (topicHours[name] || 0) + e.hoursStudied;
  });
  return Object.entries(topicHours)
    .map(([name, hours]) => ({ name, hours }))
    .sort((a, b) => b.hours - a.hours)
    .slice(0, 8);
}
