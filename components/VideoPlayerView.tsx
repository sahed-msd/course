
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, HelpCircle } from 'lucide-react';
import { MOCK_VIDEOS } from '../constants';
import VideoPlayer from './VideoPlayer';
import { User } from '../types';

interface VideoPlayerViewProps {
  user: User | null;
}

const VideoPlayerView: React.FC<VideoPlayerViewProps> = ({ user }) => {
  const { id } = useParams<{ id: string }>();
  const video = MOCK_VIDEOS.find(v => v.id === id);

  if (!video || !user) {
    return (
      <div className="p-8 text-center">
        <p className="text-slate-400">Video not found.</p>
        <Link to="/" className="text-indigo-400 hover:underline mt-4 inline-block">Return to library</Link>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <Link to="/" className="flex items-center gap-2 text-slate-400 hover:text-white transition mb-6 group">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition" />
        Back to Library
      </Link>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        {/* Core Secure Player */}
        <VideoPlayer video={video} user={user} />

        <div className="p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="px-2 py-0.5 bg-indigo-500/10 text-indigo-400 text-[10px] font-bold uppercase tracking-widest rounded border border-indigo-500/20">
                  Forensic Stream Active
                </span>
                <span className="text-xs text-slate-500 font-mono">
                  SESSION: {Math.random().toString(36).substr(2, 9).toUpperCase()}
                </span>
              </div>
              <h1 className="text-3xl font-bold text-white mb-2">{video.title}</h1>
              <p className="text-slate-400 leading-relaxed">{video.description}</p>
            </div>
            
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50 min-w-[300px]">
              <div className="flex items-center gap-2 text-indigo-400 font-bold mb-4">
                <ShieldCheck className="w-5 h-5" />
                Security Information
              </div>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-600 mt-1.5 flex-shrink-0"></div>
                  Dynamic forensic watermark linked to <strong>{user.email}</strong>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-600 mt-1.5 flex-shrink-0"></div>
                  Screen recording is detected and strictly prohibited
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-600 mt-1.5 flex-shrink-0"></div>
                  Account limited to {user.activeSessions} active session(s)
                </li>
              </ul>
              <div className="mt-6 flex items-center gap-2 text-xs text-slate-500 hover:text-slate-300 cursor-help transition">
                <HelpCircle className="w-3.5 h-3.5" />
                Why is there a moving text on my screen?
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 bg-slate-900/40 p-10 rounded-3xl border border-slate-800/50 text-slate-500 text-sm italic">
        <h4 className="font-bold text-slate-400 mb-4 not-italic uppercase tracking-widest text-xs">Security Protocol Disclaimer</h4>
        <p>This platform employs forensic session tracking. Any attempt to record, redistribute, or circumvent the access control mechanisms will lead to immediate account termination without refund and may result in legal action. The moving watermark is a security feature designed to protect intellectual property and ensure the accountability of all authorized viewers.</p>
      </div>
    </div>
  );
};

export default VideoPlayerView;
