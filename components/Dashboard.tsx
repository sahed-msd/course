
import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Clock, Info } from 'lucide-react';
import { MOCK_VIDEOS } from '../constants';

const Dashboard: React.FC = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="mb-12">
        <h1 className="text-4xl font-bold text-white mb-2">Video Library</h1>
        <p className="text-slate-400 max-w-2xl">Access premium instructional content. All streams are forensics-tagged with your credentials to discourage piracy and enable traceability.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_VIDEOS.map((video) => (
          <Link
            key={video.id}
            to={`/video/${video.id}`}
            className="group relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-indigo-500/50 transition-all hover:shadow-2xl hover:shadow-indigo-500/10"
          >
            <div className="aspect-video relative overflow-hidden">
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/40 transition flex items-center justify-center">
                <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center scale-90 group-hover:scale-100 transition duration-300 opacity-0 group-hover:opacity-100">
                  <Play className="w-6 h-6 text-white fill-white" />
                </div>
              </div>
              <div className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur px-2 py-1 rounded text-xs font-medium text-slate-200 flex items-center gap-1">
                <Clock className="w-3 h-3" /> {video.duration}
              </div>
            </div>
            
            <div className="p-5">
              <h3 className="text-lg font-bold text-slate-100 mb-2 group-hover:text-indigo-400 transition">{video.title}</h3>
              <p className="text-sm text-slate-400 line-clamp-2 mb-4">{video.description}</p>
              <div className="flex items-center justify-between pt-4 border-t border-slate-800/50">
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Info className="w-3 h-3" /> Secured Stream
                </span>
                <span className="text-xs font-mono text-indigo-500/70">{video.driveId}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
