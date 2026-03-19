import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const TRACKS = [
  'Smart Campus & Student Experience',
  'Intelligent Systems, AI & Gamified Experiences',
  'Rural Innovation & AgriTech',
  'Cybersecurity, FinTech & Digital Trust',
  'HealthTech & Wellbeing',
  'Open Innovation',
];

const PROBLEM_STATEMENTS = [
  'PS1: Infrastructure Vulnerability Assessment',
  'PS2: AI-Powered Attendance System',
  'PS3: Smart Waste Management Platform',
  'PS4: Blockchain-Based Credential Verification',
  'PS5: Mental Health Monitoring Dashboard',
  'PS6: Precision Agriculture IoT Network',
  'PS7: Gamified Learning Management System',
  'PS8: Decentralized Finance Micro-Lending',
  'PS9: Campus Navigation AR Application',
  'PS10: Autonomous Public Transport Routing',
];

const SubmissionPage = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const teamDeployed = !!localStorage.getItem('neofuture_team');
  const [submitted, setSubmitted] = useState(!!localStorage.getItem('neofuture_submission'));

  const [selectedTrack, setSelectedTrack] = useState('');
  const [selectedPS, setSelectedPS] = useState('');
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!teamDeployed) {
      navigate('/dashboard', { replace: true });
    }
  }, [teamDeployed, navigate]);

  useEffect(() => {
    const stored = localStorage.getItem('neofuture_submission');
    if (stored) {
      try {
        const data = JSON.parse(stored);
        setSelectedTrack(data.track);
        setSelectedPS(data.problemStatement);
        setFile({ name: data.fileName });
      } catch { /* ignore */ }
    }
  }, []);

  const validateFile = (f) => {
    setError('');
    if (!f) return false;
    if (f.type !== 'application/pdf') {
      setError('ERROR: Only PDF files are accepted.');
      return false;
    }
    if (f.size > 10 * 1024 * 1024) {
      setError('ERROR: File exceeds 10MB limit.');
      return false;
    }
    return true;
  };

  const handleFileSelect = (e) => {
    const f = e.target.files?.[0];
    if (f && validateFile(f)) {
      setFile(f);
      simulateUpload(f);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files?.[0];
    if (f && validateFile(f)) {
      setFile(f);
      simulateUpload(f);
    }
  };

  const simulateUpload = (f) => {
    setUploading(true);
    setUploadProgress(0);
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15 + 5;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => setUploading(false), 500);
      }
      setUploadProgress(Math.min(progress, 100));
    }, 200);
  };

  const handleSubmit = () => {
    if (!selectedTrack || !selectedPS || !file) return;
    const data = {
      track: selectedTrack,
      problemStatement: selectedPS,
      fileName: file.name,
      submittedAt: Date.now(),
    };
    localStorage.setItem('neofuture_submission', JSON.stringify(data));
    setSubmitted(true);
  };

  const teamData = (() => {
    try { return JSON.parse(localStorage.getItem('neofuture_team')); } catch { return null; }
  })();

  if (submitted) {
    return (
      <div className="fixed inset-0 bg-black overflow-hidden font-mono flex flex-col">
        <div className="auth-scanline-overlay" />
        {/* Header */}
        <div className="flex-shrink-0 flex items-center justify-between px-4 md:px-6 py-3 border-b border-cyberYellow/30 bg-cyberYellow/5">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/dashboard')} className="text-cyberYellow/60 hover:text-cyberYellow transition-colors text-xs tracking-widest">
              ← DASHBOARD
            </button>
            <span className="text-cyberYellow/20">|</span>
            <span className="text-cyberYellow text-xs md:text-sm font-black tracking-[0.15em]">BYTECODE // PROJECT_SUBMISSION</span>
          </div>
          <span className="text-green-400 text-[9px] tracking-widest font-bold">● SYSTEM_ONLINE</span>
        </div>
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="text-center max-w-md">
            <div className="text-4xl md:text-6xl font-black text-green-400 tracking-[0.15em] mb-4 extreme-glitch" data-text="TRANSMISSION_COMPLETE">
              TRANSMISSION_COMPLETE
            </div>
            <div className="text-cyberYellow/40 text-[10px] tracking-widest mb-6">
              Your project submission has been recorded and locked.
            </div>
            <div className="border border-green-400/20 bg-black/60 p-4 text-left text-[10px] space-y-2 text-cyberYellow/50">
              <div>TRACK: <span className="text-cyberYellow">{selectedTrack}</span></div>
              <div>PROBLEM: <span className="text-cyberYellow">{selectedPS}</span></div>
              <div>FILE: <span className="text-cyberYellow">{file?.name}</span></div>
            </div>
            <button
              onClick={() => navigate('/dashboard')}
              className="mt-6 text-[10px] text-cyberYellow border border-cyberYellow/30 px-6 py-2 tracking-widest hover:bg-cyberYellow/10 transition-all"
            >
              ← RETURN_TO_DASHBOARD
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black overflow-hidden font-mono flex flex-col">
      <div className="auth-scanline-overlay" />

      {/* Header */}
      <div className="flex-shrink-0 flex items-center justify-between px-4 md:px-6 py-3 border-b border-cyberYellow/30 bg-cyberYellow/5">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/dashboard')} className="text-cyberYellow/60 hover:text-cyberYellow transition-colors text-xs tracking-widest">
            ← DASHBOARD
          </button>
          <span className="text-cyberYellow/20">|</span>
          <span className="text-cyberYellow text-xs md:text-sm font-black tracking-[0.15em]">BYTECODE // PROJECT_SUBMISSION</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-green-400 text-[9px] tracking-widest font-bold hidden sm:inline">● SYSTEM_ONLINE</span>
          <span className="text-cyberYellow/30 text-[9px] tracking-widest hidden md:inline">LOC: 37.7749° N, 122.4194° W</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-8">
        <div className="max-w-2xl mx-auto">
          {/* Title */}
          <div className="mb-6">
            <div className="text-[10px] text-cyberYellow/40 tracking-widest mb-1">{'{INITIALIZING_PROTOCOL}'}</div>
            <h1 className="text-xl md:text-3xl font-black text-cyberYellow tracking-[0.08em]">UPLOAD_SEQUENCE</h1>
          </div>

          {/* Step 1: Track */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <span className={`w-2 h-2 rounded-full ${selectedTrack ? 'bg-green-400' : 'bg-cyberYellow/30'}`} />
              <span className="text-[10px] text-cyberYellow/60 tracking-widest font-bold">#1 // SELECT_TRACK</span>
            </div>
            <select
              value={selectedTrack}
              onChange={(e) => setSelectedTrack(e.target.value)}
              className="w-full bg-black/60 border border-cyberYellow/20 text-cyberYellow text-xs px-3 py-3 font-mono focus:border-cyberYellow focus:outline-none appearance-none cursor-pointer hover:border-cyberYellow/60 transition-all"
            >
              <option value="" className="bg-black">-- Select Track --</option>
              {TRACKS.map(t => <option key={t} value={t} className="bg-black">{t}</option>)}
            </select>
          </div>

          {/* Step 2: Problem Statement */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <span className={`w-2 h-2 rounded-full ${selectedPS ? 'bg-green-400' : 'bg-cyberYellow/30'}`} />
              <span className="text-[10px] text-cyberYellow/60 tracking-widest font-bold">#2 // PROBLEM_STATEMENT</span>
            </div>
            <select
              value={selectedPS}
              onChange={(e) => setSelectedPS(e.target.value)}
              className="w-full bg-black/60 border border-cyberYellow/20 text-cyberYellow text-xs px-3 py-3 font-mono focus:border-cyberYellow focus:outline-none appearance-none cursor-pointer hover:border-cyberYellow/60 transition-all"
            >
              <option value="" className="bg-black">-- Select Problem Statement --</option>
              {PROBLEM_STATEMENTS.map(ps => <option key={ps} value={ps} className="bg-black">{ps}</option>)}
            </select>
          </div>

          {/* Step 3: Upload */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <span className={`w-2 h-2 rounded-full ${file ? 'bg-green-400' : 'bg-cyberYellow/30'}`} />
              <span className="text-[10px] text-cyberYellow/60 tracking-widest font-bold">#3 // PROJECT_ABSTRACT_PPT</span>
            </div>

            {/* Drop zone */}
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed p-8 md:p-12 text-center cursor-pointer transition-all ${
                dragOver
                  ? 'border-cyberYellow bg-cyberYellow/10'
                  : file
                    ? 'border-green-400/40 bg-green-400/5'
                    : 'border-cyberYellow/20 hover:border-cyberYellow/50 bg-black/30'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf"
                onChange={handleFileSelect}
                className="hidden"
              />
              {uploading ? (
                <div className="space-y-3">
                  <div className="text-cyberYellow text-xs tracking-widest animate-pulse">UPLOADING...</div>
                  <div className="h-2 bg-cyberYellow/10 rounded-sm overflow-hidden max-w-xs mx-auto">
                    <div className="h-full bg-cyberYellow transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
                  </div>
                  <div className="text-[9px] text-cyberYellow/40">{Math.floor(uploadProgress)}%</div>
                </div>
              ) : file ? (
                <div className="space-y-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-green-400 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                  <div className="text-green-400 text-xs tracking-widest">{file.name}</div>
                  <div className="text-[9px] text-cyberYellow/30">Click to replace</div>
                </div>
              ) : (
                <div className="space-y-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-cyberYellow/40 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
                  </svg>
                  <div className="text-cyberYellow/60 text-xs tracking-widest">CLICK_TO_UPLOAD_PDF_DATA</div>
                  <div className="text-[9px] text-cyberYellow/30">PDF only • Max 10MB • Drag & drop supported</div>
                </div>
              )}
            </div>

            {error && (
              <div className="mt-2 text-glitchRed text-[10px] tracking-widest font-bold animate-pulse">{error}</div>
            )}

            {/* Reference PPT download */}
            <div className="mt-4 border border-cyberYellow/10 p-3 text-[10px] text-cyberYellow/40 flex items-center justify-between">
              <span>⌐ This is the reference PPT. Please refer to it to understand the required submission format.</span>
            </div>
            <button className="mt-2 text-[10px] text-cyberYellow border border-cyberYellow/20 px-4 py-2 tracking-widest hover:bg-cyberYellow/10 hover:border-cyberYellow/50 transition-all flex items-center gap-2">
              <span>DOWNLOAD_REFERENCE_PPT</span>
              <span>↓</span>
            </button>
          </div>

          {/* Verification info */}
          <div className="mb-6 text-[9px] text-cyberYellow/30 space-y-1">
            <div>◂ CHECKING_INTEGRITY_OF</div>
            <div>◂ DATABASE_PARALLEL_ID</div>
            <div>◂ SERIAL_TRACE_MANIFEST</div>
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={!selectedTrack || !selectedPS || !file || uploading}
            className="w-full py-4 bg-cyberYellow text-black font-black text-sm tracking-[0.2em] uppercase transition-all hover:shadow-[0_0_30px_rgba(255,251,0,0.6)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <span>EXECUTE_SUBMISSION</span>
            <span>⚡</span>
          </button>

          {/* Bottom stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-6">
            {[
              'FILE_HASH: AUTO',
              'PROT_VERSION: 10.104',
              'NET_INDEX: SLICE 04/21',
              'LATENCY: 4.7ms'
            ].map((s, i) => (
              <div key={i} className="border border-cyberYellow/10 p-2 text-[8px] text-cyberYellow/20 tracking-widest text-center">
                {s}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmissionPage;
