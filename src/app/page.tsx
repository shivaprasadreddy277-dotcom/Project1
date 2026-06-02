'use client';

import { useMemo } from 'react';
import { getTopics, getJournalEntries, getStudyStreak, getRevisionItems, checkAndUnlockAchievements } from '@/lib/store';
import { Brain, BookOpen, Calendar, Target, Flame, Clock, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { format, parseISO, isToday, isPast } from 'date-fns';

function useClientData() {
  return useMemo(() => {
    if (typeof window === 'undefined') {
      return {
        totalTopics: 0,
        activeTopics: 0,
        completedTopics: 0,
        totalHours: 0,
        streak: 0,
        dueRevisions: 0,
        recentEntries: [] as { date: string; hours: number; topic: string }[],
        achievements: 0,
      };
    }

    const topics = getTopics();
    const entries = getJournalEntries();
    const streak = getStudyStreak();
    const revisions = getRevisionItems();
    const achievements = checkAndUnlockAchievements();

    const dueRevisions = revisions.filter(r =>
      r.stage !== 'mastered' && (isToday(parseISO(r.nextReview)) || isPast(parseISO(r.nextReview)))
    ).length;

    const recentEntries = entries
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 5)
      .map(e => ({
        date: e.date,
        hours: e.hoursStudied,
        topic: e.topicId ? (topics.find(t => t.id === e.topicId)?.name || 'Unknown') : 'General',
      }));

    return {
      totalTopics: topics.length,
      activeTopics: topics.filter(t => t.status === 'learning').length,
      completedTopics: topics.filter(t => t.status === 'completed' || t.status === 'mastered').length,
      totalHours: entries.reduce((sum, e) => sum + e.hoursStudied, 0),
      streak: streak.currentStreak,
      dueRevisions,
      recentEntries,
      achievements: achievements.filter(a => a.unlockedAt).length,
    };
  }, []);
}

export default function Dashboard() {
  const stats = useClientData();

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Welcome to Your Second Brain</h1>
        <p className="text-gray-500 dark:text-gray-400">Track, organize, and master your learning journey.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <DashCard icon={Brain} label="Total Topics" value={stats.totalTopics} color="bg-indigo-500" />
        <DashCard icon={Flame} label="Day Streak" value={stats.streak} color="bg-orange-500" />
        <DashCard icon={Clock} label="Hours Studied" value={stats.totalHours.toFixed(1)} color="bg-blue-500" />
        <DashCard icon={Target} label="Completed" value={stats.completedTopics} color="bg-green-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Link href="/topics" className="p-4 bg-indigo-50 dark:bg-indigo-500/10 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-500/20 transition-colors">
              <Brain className="w-5 h-5 text-indigo-500 mb-2" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Add Topic</span>
            </Link>
            <Link href="/journal" className="p-4 bg-blue-50 dark:bg-blue-500/10 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-500/20 transition-colors">
              <BookOpen className="w-5 h-5 text-blue-500 mb-2" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Log Study</span>
            </Link>
            <Link href="/revision" className="p-4 bg-orange-50 dark:bg-orange-500/10 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-500/20 transition-colors">
              <Calendar className="w-5 h-5 text-orange-500 mb-2" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Review ({stats.dueRevisions} due)</span>
            </Link>
            <Link href="/analytics" className="p-4 bg-green-50 dark:bg-green-500/10 rounded-lg hover:bg-green-100 dark:hover:bg-green-500/20 transition-colors">
              <TrendingUp className="w-5 h-5 text-green-500 mb-2" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Analytics</span>
            </Link>
          </div>
        </div>

        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
          {stats.recentEntries.length > 0 ? (
            <div className="space-y-3">
              {stats.recentEntries.map((entry, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
                  <div>
                    <span className="text-sm text-gray-700 dark:text-gray-300">{entry.topic}</span>
                    <span className="text-xs text-gray-400 ml-2">{format(parseISO(entry.date), 'MMM d')}</span>
                  </div>
                  <span className="text-sm font-medium text-indigo-500">{entry.hours}h</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 text-center py-6">No activity yet. Start learning!</p>
          )}
        </div>
      </div>

      {stats.dueRevisions > 0 && (
        <div className="p-4 bg-red-50 dark:bg-red-500/10 rounded-xl border border-red-200 dark:border-red-800/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-red-500" />
              <span className="text-sm font-medium text-red-700 dark:text-red-400">
                You have {stats.dueRevisions} revision{stats.dueRevisions > 1 ? 's' : ''} due today!
              </span>
            </div>
            <Link href="/revision" className="px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm">
              Review Now
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

function DashCard({ icon: Icon, label, value, color }: { icon: React.ElementType; label: string; value: string | number; color: string }) {
  return (
    <div className="p-5 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
      <div className={`w-10 h-10 ${color} rounded-lg flex items-center justify-center mb-3`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div className="text-2xl font-bold text-gray-900 dark:text-white">{value}</div>
      <div className="text-sm text-gray-500">{label}</div>
    </div>
  );
}
