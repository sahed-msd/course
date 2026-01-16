
import React, { useRef, useEffect, useState } from 'react';
import { Maximize2, Minimize2, Volume2, VolumeX, Play, Pause, Settings } from 'lucide-react';
import { User, Video } from '../types';
import { WATERMARK_MOVE_INTERVAL_MS } from '../constants';

interface VideoPlayerProps {
  video: Video;
  user: User;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ video, user }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [watermarkPos, setWatermarkPos] = useState({ x: 50, y: 50 });

  // Update watermark position periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setWatermarkPos({
        x: 10 + Math.random() * 80, // 10% to 90%
        y: 10 + Math.random() * 80  // 10% to 90%
      });
    }, WATERMARK_MOVE_INTERVAL_MS);
    return () => clearInterval(interval);
  }, []);

  // Sync canvas with video frames
  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let requestID: number;

    const render = () => {
      // Set canvas size to match video aspect ratio
      if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
        canvas.width = video.videoWidth || 1280;
        canvas.height = video.videoHeight || 720;
      }

      // 1. Draw video frame
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      // 2. Draw Forensic Watermark
      const now = new Date();
      const timestamp = now.toLocaleString();
      const watermarkText = `SECURED: ${user.email} | ${timestamp} | SESSION: TRACE-2024`;

      ctx.save();
      ctx.font = `${Math.max(12, canvas.width / 50)}px monospace`;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
      ctx.shadowBlur = 4;
      
      const x = (watermarkPos.x / 100) * canvas.width;
      const y = (watermarkPos.y / 100) * canvas.height;
      
      // Prevent watermark from going off-screen
      const metrics = ctx.measureText(watermarkText);
      const textWidth = metrics.width;
      const safeX = Math.min(Math.max(20, x), canvas.width - textWidth - 20);
      const safeY = Math.min(Math.max(30, y), canvas.height - 20);

      ctx.fillText(watermarkText, safeX, safeY);
      
      // Subtle repeating background watermark (optional for higher security)
      ctx.globalAlpha = 0.03;
      for(let i=0; i<canvas.width; i+=400) {
        for(let j=0; j<canvas.height; j+=200) {
           ctx.fillText(user.id, i, j);
        }
      }

      ctx.restore();

      requestID = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(requestID);
  }, [user, watermarkPos]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const handleProgress = () => {
    if (videoRef.current) {
      const p = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(p);
    }
  };

  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    const bar = e.currentTarget;
    const rect = bar.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const p = x / rect.width;
    if (videoRef.current) {
      videoRef.current.currentTime = p * videoRef.current.duration;
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = parseFloat(e.target.value);
    setVolume(v);
    if (videoRef.current) {
      videoRef.current.volume = v;
      setIsMuted(v === 0);
    }
  };

  return (
    <div 
      ref={containerRef}
      className="relative group bg-black aspect-video flex items-center justify-center overflow-hidden cursor-none group-hover:cursor-default"
      onMouseMove={() => {
        setShowControls(true);
        // Hide controls after 3s of inactivity
        setTimeout(() => setShowControls(false), 3000);
      }}
    >
      {/* 
          HIDDEN VIDEO SOURCE 
          In production, this src would be a proxy URL (e.g. /api/stream/:driveId) 
          which fetches from Google Drive via service account.
      */}
      <video
        ref={videoRef}
        src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
        className="hidden"
        onTimeUpdate={handleProgress}
        onEnded={() => setIsPlaying(false)}
        playsInline
        crossOrigin="anonymous"
      />

      {/* VISIBLE CANVAS PLAYER */}
      <canvas 
        ref={canvasRef} 
        onClick={togglePlay}
        className="w-full h-full object-contain cursor-pointer"
      />

      {/* OVERLAY CONTROLS */}
      <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
        <div className="absolute bottom-0 left-0 right-0 p-4 space-y-4">
          
          {/* Progress Bar */}
          <div 
            className="w-full h-1.5 bg-white/20 rounded-full cursor-pointer hover:h-2 transition-all relative overflow-hidden"
            onClick={seek}
          >
            <div 
              className="absolute left-0 top-0 bottom-0 bg-indigo-500 rounded-full"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={togglePlay} className="text-white hover:text-indigo-400 transition">
                {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current" />}
              </button>
              
              <div className="flex items-center gap-2 group/volume">
                <button onClick={() => setIsMuted(!isMuted)} className="text-white">
                  {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
                <input 
                  type="range" 
                  min="0" 
                  max="1" 
                  step="0.01" 
                  value={volume}
                  onChange={handleVolume}
                  className="w-0 group-hover/volume:w-20 transition-all origin-left accent-indigo-500"
                />
              </div>

              <div className="text-xs text-white/70 font-mono">
                {videoRef.current ? Math.floor(videoRef.current.currentTime / 60) : 0}:
                {videoRef.current ? String(Math.floor(videoRef.current.currentTime % 60)).padStart(2, '0') : '00'} / {video.duration}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="text-white/70 hover:text-white">
                <Settings className="w-5 h-5" />
              </button>
              <button onClick={toggleFullscreen} className="text-white hover:text-indigo-400">
                {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {!isPlaying && !videoRef.current?.currentTime && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <button onClick={togglePlay} className="w-20 h-20 bg-indigo-600 rounded-full flex items-center justify-center shadow-2xl shadow-indigo-500/40 hover:scale-110 transition active:scale-95">
            <Play className="w-10 h-10 text-white fill-white ml-1" />
          </button>
        </div>
      )}
    </div>
  );
};

export default VideoPlayer;
