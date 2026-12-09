
'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { CircleAlert, RefreshCw } from 'lucide-react';
import AITwinLoader from '@/components/aitwin/AITwinLoader';
import TwinProfile from '@/components/aitwin/TwinProfile';
import RetentionWave from '@/components/aitwin/RetentionWave';
import MasteryFlow from '@/components/aitwin/MasteryFlow';
import NeuralLogs from '@/components/aitwin/NeuralLogs';
import TrophyGrid from '@/components/aitwin/TrophyGrid';

import { 
  getTwinProfile, 
  getRetentionWave, 
  getMasteryFlow, 
  getNeuralLogs, 
  getTrophies, 
  syncTwinNow,
  validateTwinSession
} from '@/services/aitwinService'; 

import { generateTwinInsight, getFocusRecommendation } from '@/services/groqService';

export default function AITwinDashboard() {
  const [profile, setProfile] = useState(null);
  const [wave, setWave] = useState(null);
  const [flow, setFlow] = useState(null);
  const [logs, setLogs] = useState([]);
  const [trophies, setTrophies] = useState([]);
  const [dashboardError, setDashboardError] = useState('');
  const [dashboardLoading, setDashboardLoading] = useState(true);
  const [requiresSignIn, setRequiresSignIn] = useState(false);
  const [busyAction, setBusyAction] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  const [inferenceModalText, setInferenceModalText] = useState(null);
  const [inferenceLoading, setInferenceLoading] = useState(false);

  async function hydrateDashboardData() {
    const sessionValid = await validateTwinSession();
    if (sessionValid !== true) {
      const signedOut = sessionValid === false;
      setRequiresSignIn(signedOut);
      setDashboardError(signedOut
        ? 'Sign in to load your personal AI Twin data.'
        : 'MindBridge could not reach the server. Check your connection and retry.');
      setDashboardLoading(false);
      return false;
    }

    setRequiresSignIn(false);
    try {
      const [p, w, f, l, t] = await Promise.all([
        getTwinProfile(),
        getRetentionWave(),
        getMasteryFlow(),
        getNeuralLogs(),
        getTrophies()
      ]);

      setProfile(p);
      setWave(w);
      setFlow(f);
      setLogs(l);
      setTrophies(t);
      setDashboardError('');

      if (!p || !w || !f) {
        setDashboardError('AI Twin data could not be loaded. Your session may have expired; sign in again or retry.');
        return false;
      }
      return true;
    } catch (error) {
      console.error('AI Twin dashboard hydration failed:', error);
      setDashboardError('AI Twin data could not be loaded. Your session may have expired; sign in again or retry.');
      return false;
    } finally {
      setDashboardLoading(false);
    }
  }

  async function handleRetryLoad() {
    setBusyAction('retry');
    setDashboardLoading(true);
    setDashboardError('');
    setStatusMessage('');
    try {
      await Promise.all([
        hydrateDashboardData(),
        new Promise((resolve) => setTimeout(resolve, 450))
      ]);
    } finally {
      setBusyAction('');
    }
  }

  useEffect(() => {
    Promise.resolve().then(() => hydrateDashboardData());
  }, []);

  const handleSystemSync = async () => {
    setBusyAction('sync');
    setDashboardLoading(true);
    setDashboardError('');
    setStatusMessage('');

    try {
      const sessionValid = await validateTwinSession();
      if (sessionValid !== true) {
        const signedOut = sessionValid === false;
        setRequiresSignIn(signedOut);
        setDashboardError(signedOut
          ? 'Your session is missing or expired. Sign in to refresh your AI Twin.'
          : 'MindBridge could not reach the server. Check your connection and retry.');
        return;
      }

      const synced = await syncTwinNow();
      if (!synced) {
        setDashboardError('The sync request failed. Check your connection and try again.');
        return;
      }

      const refreshed = await hydrateDashboardData();
      if (refreshed) setStatusMessage('AI Twin data refreshed from your latest study activity.');
    } catch (error) {
      setDashboardError(error.message || 'Could not refresh AI Twin data. Please try again.');
    } finally {
      setBusyAction('');
      setDashboardLoading(false);
    }
  };

  const handleRequestInsights = async () => {
    if (!profile) return;
    setInferenceLoading(true);
    try {
      const outputInsightText = await generateTwinInsight();
      setInferenceModalText({ title: `${profile.preferences?.aiTwinName || 'AI Twin'} · progress review`, body: outputInsightText });
    } catch (err) {
      setInferenceModalText({ title: 'Recommendation unavailable', body: err.message || 'Could not load a progress review. Please try again.' });
    } finally {
      setInferenceLoading(false);
    }
  };

  const handleBuildFocusPlan = async () => {
    if (!profile) return;
    setInferenceModalText(null);
    setInferenceLoading(true);
    try {
      const preferences = profile.preferences || {};
      const selectedTopic = preferences.aiWeakTopics?.split(',')[0]?.trim()
        || profile.weakTopics?.[0]
        || preferences.aiPreferredSubjects?.split(',')[0]?.trim()
        || flow?.courseName
        || 'your next lesson';
      const focusPlan = await getFocusRecommendation(selectedTopic, 45);
      setInferenceModalText({ title: `${profile.preferences?.aiTwinName || 'AI Twin'} · 45-minute focus plan`, body: focusPlan });
    } catch (err) {
      setInferenceModalText({ title: 'Focus plan unavailable', body: err.message || 'Could not build a focus plan. Please try again.' });
    } finally {
      setInferenceLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-[1120px] mx-auto px-5 py-6 bg-black min-h-screen box-border text-white antialiased">
      <div className="flex flex-col sm:flex-row justify-between items-start gap-5 mb-2">
        <div>
          <h1 className="text-2xl font-semibold text-white tracking-tight mb-1">AI Twin</h1>
          <p className="text-sm text-zinc-400 leading-normal">Review your recorded learning activity, course progress, and personalized next steps.</p>
        </div>
        <button className="bg-zinc-950 border border-zinc-800 text-white px-5 py-2.5 rounded-sm text-xs font-semibold cursor-pointer transition-colors duration-150 hover:bg-white hover:text-black hover:border-white flex-shrink-0 disabled:cursor-wait disabled:opacity-60" onClick={handleSystemSync} disabled={Boolean(busyAction)}>
          {busyAction === 'sync' ? 'Refreshing...' : 'Refresh data'}
        </button>
      </div>

      {statusMessage && <p role="status" className="border border-emerald-900/70 bg-emerald-950/30 px-4 py-3 text-xs text-emerald-100">{statusMessage}</p>}

      {dashboardError && !dashboardLoading && (
        <div role="alert" className="flex flex-col gap-4 rounded-lg border border-amber-900/60 bg-gradient-to-r from-amber-950/50 to-zinc-950 px-4 py-4 text-amber-50 shadow-sm shadow-black/20">
          <div className="flex min-w-0 items-start gap-3">
            <CircleAlert className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-300" aria-hidden="true" />
            <p className="min-w-0 flex-1 text-[13px] leading-relaxed">{dashboardError}</p>
          </div>
          <div className="flex flex-wrap justify-end gap-2">
            {(requiresSignIn || dashboardError.toLowerCase().includes('session')) && (
              <Link
                href="/login"
                className="inline-flex min-h-9 items-center justify-center rounded-md bg-amber-100 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-white"
              >
                Sign in
              </Link>
            )}
            <button
              className="inline-flex min-h-9 items-center justify-center gap-2 rounded-md border border-amber-800/80 bg-amber-950/40 px-3 py-2 text-xs font-semibold text-amber-100 transition-colors hover:bg-amber-900/60 disabled:cursor-wait disabled:opacity-60"
              onClick={handleRetryLoad}
              disabled={Boolean(busyAction)}
              aria-busy={busyAction === 'retry'}
              aria-label={busyAction === 'retry' ? 'Generating AI Twin data' : 'Retry loading'}
            >
              {busyAction === 'retry' ? (
                <AITwinLoader />
              ) : (
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {busyAction !== 'retry' && <span>Retry loading</span>}
            </button>
          </div>
        </div>
      )}

      {!dashboardError && (
        <>
          <div className="w-full">
            <TwinProfile
              profile={profile}
              onInsight={handleRequestInsights}
              onFocus={handleBuildFocusPlan}
              isLoading={inferenceLoading}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            <RetentionWave data={wave} />
            <MasteryFlow flow={flow} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6 w-full">
            <NeuralLogs logs={logs} />
            <TrophyGrid trophies={trophies} />
          </div>
        </>
      )}

      {(inferenceModalText || inferenceLoading) && (
        <div className="fixed inset-0 bg-black/85 flex items-center justify-center z-50 p-5 backdrop-blur-xs" onClick={() => !inferenceLoading && setInferenceModalText(null)}>
          <div className="bg-[#09090b] border border-zinc-800 rounded-sm max-w-[580px] w-full p-6 box-border flex flex-col max-h-[85vh]" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4 border-b border-zinc-900 pb-3">
              <h4 className="text-sm text-white font-semibold">{inferenceLoading ? 'Preparing your recommendation…' : inferenceModalText?.title}</h4>
              {!inferenceLoading && <button aria-label="Close recommendation" className="bg-transparent border-none text-zinc-500 cursor-pointer text-base hover:text-white" onClick={() => setInferenceModalText(null)}>✕</button>}
            </div>
            <div className="overflow-y-auto flex-1 mb-5 pr-1 scrollbar-thin">
              {inferenceLoading ? (
                <div className="flex flex-col items-center justify-center gap-4 py-10 text-center text-xs text-zinc-500">
                  <div className="w-3 h-3 bg-white rounded-full animate-ping" />
                  <span>Using your saved preferences and recorded learning activity.</span>
                </div>
              ) : (
                <p className="text-xs text-zinc-300 leading-relaxed whitespace-pre-wrap font-sans">{inferenceModalText?.body}</p>
              )}
            </div>
            {!inferenceLoading && (
              <button className="w-full bg-white text-black border-none p-3 text-xs font-semibold rounded-sm cursor-pointer hover:bg-zinc-200" onClick={() => setInferenceModalText(null)}>
                Close
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}