


'use client';
import React from 'react';
import Link from 'next/link';

export default function TwinProfile({ profile, onInsight, onFocus, isLoading }) {
  if (!profile) return <div className="text-zinc-500 p-7 bg-zinc-950 border border-zinc-800/50 rounded-sm text-sm">Loading your learning profile...</div>;

  const preferences = profile.preferences || {};
  const priorityTopics = preferences.aiWeakTopics?.split(',').map(topic => topic.trim()).filter(Boolean) || [];
  const preferredSubjects = preferences.aiPreferredSubjects?.split(',').map(subject => subject.trim()).filter(Boolean) || [];
  const totalMinutes = Math.floor((profile.weeklyStudySeconds || 0) / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return (
    <div className="bg-[#09090b] border border-zinc-800 rounded-sm p-7 w-full box-border">
      <div className="flex flex-col md:flex-row gap-7 items-start">
        <div className="w-16 h-16 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-2xl font-semibold text-white flex-shrink-0" aria-hidden="true">
          <span>{preferences.aiTwinName?.trim()?.[0]?.toUpperCase() || 'M'}</span>
        </div>

        <div className="flex-1 min-w-0 w-full">
          <div className="text-[9px] uppercase tracking-wider text-zinc-500 font-semibold mb-1.5">Your learning dashboard</div>
          <h2 className="text-xl font-semibold tracking-tight text-white mb-1.5">{preferences.aiTwinName || 'MindBridge Twin'}</h2>
          <p className="text-sm text-zinc-400 mb-3 leading-relaxed">
            A clear view of your recorded portal activity and course progress. Recommendations follow the preferences you set.
          </p>

          <div className="mb-5 flex flex-wrap gap-2 text-[10px] text-zinc-400">
            <span className="rounded-full border border-zinc-800 px-2.5 py-1">{preferences.aiPersonality || 'patient'} tone</span>
            <span className="rounded-full border border-zinc-800 px-2.5 py-1">{preferences.aiTeachingStyle || 'step-by-step'} guidance</span>
            <span className="rounded-full border border-zinc-800 px-2.5 py-1">{preferences.aiResponseDetail || 'balanced'} detail</span>
            <span className="rounded-full border border-zinc-800 px-2.5 py-1">{preferences.aiLanguage || 'English'}</span>
          </div>

          {(priorityTopics.length > 0 || preferredSubjects.length > 0) && (
            <div className="mb-5 flex flex-col gap-3">
              {priorityTopics.length > 0 && (
                <div>
                  <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-zinc-500">Topics you asked to prioritize</h3>
                  <div className="flex flex-wrap gap-2">
                    {priorityTopics.map(topic => <span key={topic} className="rounded-sm border border-amber-900/70 bg-amber-950/30 px-2.5 py-1 text-xs text-amber-200">{topic}</span>)}
                  </div>
                </div>
              )}
              {preferredSubjects.length > 0 && (
                <div>
                  <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-zinc-500">Preferred subjects</h3>
                  <div className="flex flex-wrap gap-2">
                    {preferredSubjects.map(subject => <span key={subject} className="rounded-sm border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-300">{subject}</span>)}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            <div className="bg-zinc-950 border border-zinc-900 rounded-sm p-3.5 flex flex-col gap-1">
              <span className="text-[9px] font-semibold tracking-wider uppercase text-zinc-500">Quiz accuracy</span>
              <span className="text-base font-bold text-white font-mono">{profile.quizAccuracy == null ? '—' : `${profile.quizAccuracy}%`}</span>
              <span className="text-[10px] text-zinc-600">{profile.quizAttempts} recorded attempts</span>
            </div>
            <div className="bg-zinc-950 border border-zinc-900 rounded-sm p-3.5 flex flex-col gap-1">
              <span className="text-[9px] font-semibold tracking-wider uppercase text-zinc-500">Portal time · 7 days</span>
              <span className="text-base font-bold text-white font-mono">{hours}h {minutes}m</span>
              <span className="text-[10px] text-zinc-600">Tracked while the portal is visible</span>
            </div>
            <div className="bg-zinc-950 border border-zinc-900 rounded-sm p-3.5 flex flex-col gap-1">
              <span className="text-[9px] font-semibold tracking-wider uppercase text-zinc-500">Active days · 7 days</span>
              <span className="text-base font-bold text-white font-mono">{profile.activeDaysThisWeek}/7</span>
              <span className="text-[10px] text-zinc-600">Based on recorded portal activity</span>
            </div>
            <div className="bg-zinc-950 border border-zinc-900 rounded-sm p-3.5 flex flex-col gap-1">
              <span className="text-[9px] font-semibold tracking-wider uppercase text-zinc-500">Current streak</span>
              <span className="text-base font-bold text-white font-mono">{profile.currentStreak} days</span>
              <span className="text-[10px] text-zinc-600">Consecutive days with portal activity</span>
            </div>
          </div>

          {(profile.strongTopics?.length > 0 || profile.weakTopics?.length > 0) && (
            <div className="mb-5">
              <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-zinc-500">Quiz topics</h3>
              <div className="flex flex-wrap gap-2">
                {profile.strongTopics?.map(topic => (
                  <span key={`strong-${topic}`} className="rounded-sm border border-emerald-900/70 bg-emerald-950/30 px-2.5 py-1 text-xs text-emerald-200">Higher scores · {topic}</span>
                ))}
                {profile.weakTopics?.map(topic => (
                  <span key={`review-${topic}`} className="rounded-sm border border-amber-900/70 bg-amber-950/30 px-2.5 py-1 text-xs text-amber-200">Review · {topic}</span>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <button disabled={isLoading} className="bg-transparent border border-zinc-700 hover:border-white text-white px-[18px] py-2.5 rounded-sm text-xs font-semibold cursor-pointer transition-colors duration-150 disabled:cursor-wait disabled:opacity-60" onClick={onInsight}>
              Review my progress
            </button>
            <button disabled={isLoading} className="bg-white text-black px-[18px] py-2.5 rounded-sm text-xs font-semibold cursor-pointer transition-colors duration-150 hover:bg-zinc-200 disabled:cursor-wait disabled:opacity-60" onClick={onFocus}>
              Build a focus plan
            </button>
            <Link href="/student/settings" className="text-xs text-zinc-400 underline underline-offset-4 hover:text-white sm:ml-auto">
              Edit Twin settings
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}