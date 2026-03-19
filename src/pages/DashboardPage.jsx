import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [uptime, setUptime] = useState(0);
  const [terminalLogs, setTerminalLogs] = useState([]);
  const [encryptionProgress, setEncryptionProgress] = useState(0);
  const terminalRef = useRef(null);

  const teamDeployed = !!localStorage.getItem('neofuture_team');
  const submissionComplete = !!localStorage.getItem('neofuture_submission');

  // Uptime counter
  useEffect(() => {
    const interval = setInterval(() => setUptime(p => p + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  // Terminal logs
  useEffect(() => {
    const logs = [
      '> SYSTEM BOOT COMPLETE',
      '> LOADING USER PROFILE...',
      `> USER: ${user?.name || 'UNKNOWN'}`,
      '> SECURITY SCAN: PASSED',
      '> INITIALIZING MODULES...',
      '> TEAM_PROTOCOL: LOADED',
      '> UPLOAD_SEQUENCE: STANDBY',
      '> MISSION_GUIDELINES: ACTIVE',
      '> NETWORK UPLINK ESTABLISHED',
      '> CHECKING FOR THREATS...',
      '> MONITORING INCOMING DATA STREAMS',
      '> ENCRYPTION LAYER: AES-256',
      '> FIREWALL STATUS: OPTIMAL',
      `> SESSION ID: ${user?.id || 'NULL'}`,
      '> ALL SYSTEMS NOMINAL',
    ];
    let idx = 0;
    const interval = setInterval(() => {
      setTerminalLogs(prev => {
        const next = [...prev, logs[idx % logs.length]];
        idx++;
        return next.slice(-20);
      });
    }, 1200);
    return () => clearInterval(interval);
  }, [user]);

  // Scroll terminal
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [terminalLogs]);

  // Encryption progress
  useEffect(() => {
    const interval = setInterval(() => {
      setEncryptionProgress(p => {
        if (p >= 100) return 0;
        return p + Math.random() * 8;
      });
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const formatUptime = (s) => {
    const h = String(Math.floor(s / 3600)).padStart(2, '0');
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    const sec = String(s % 60).padStart(2, '0');
    return `${h}:${m}:${sec}`;
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const modules = [
    {
      id: 'team',
      title: 'TEAM_PROTOCOL',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
        </svg>
      ),
      status: teamDeployed ? (submissionComplete ? 'LOCKED' : 'DEPLOYED') : 'READY',
      statusColor: teamDeployed ? 'text-green-400' : 'text-cyberYellow',
      description: teamDeployed ? 'Team deployed. Configuration locked.' : 'Configure your squad. Register team members.',
      locked: false,
      readOnly: teamDeployed,
      path: '/team',
    },
    {
      id: 'submission',
      title: 'UPLOAD_SEQUENCE',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
        </svg>
      ),
      status: submissionComplete ? 'TRANSMITTED' : teamDeployed ? 'UNLOCKED' : 'LOCKED',
      statusColor: submissionComplete ? 'text-green-400' : teamDeployed ? 'text-cyberYellow' : 'text-glitchRed',
      description: submissionComplete
        ? 'Submission complete. Data transmitted.'
        : teamDeployed
          ? 'Upload your project submission.'
          : 'REQUIRES: TEAM_DEPLOYMENT',
      locked: !teamDeployed,
      path: '/submission',
    },
    {
      id: 'guidelines',
      title: 'MISSION_GUIDELINES',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
        </svg>
      ),
      status: 'ACCESSIBLE',
      statusColor: 'text-glitchBlue',
      description: 'Review mission protocols and event guidelines.',
      locked: false,
      path: '/guidelines',
    },
  ];

  return (
    <div className="fixed inset-0 bg-black overflow-hidden font-mono flex flex-col">
      {/* Scanline overlay */}
      <div className="auth-scanline-overlay" />

      {/* Top Status Bar */}
      <div className="flex-shrink-0 flex items-center justify-between px-3 md:px-6 py-2 border-b border-cyberYellow/30 bg-cyberYellow/5 text-[9px] md:text-[11px] tracking-widest relative overflow-hidden">
        <div className="flex items-center gap-4 md:gap-6 text-cyberYellow font-black">
          <span className="text-glitchRed">NEOFUTURE_OS</span>
          <span className="hidden sm:inline text-cyberYellow/60">REGION: 0x7F-NULL</span>
        </div>

        {/* Scrolling status text */}
        <div className="absolute left-1/2 -translate-x-1/2 overflow-hidden max-w-[40%] hidden md:block">
          <div className="dashboard-scroll-text text-cyberYellow/50 whitespace-nowrap">
            ◆ UPLINK... [{Math.floor(60 + Math.random() * 30)}%] // ENCRYPTING NODE 04... // ALERT: UNAUTHORIZED ACCESS DETECTED IN SECTOR 7 // DATA_STREAM: 1010011010110. ◆
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-6 text-cyberYellow/70">
          <span className="hidden sm:inline">LATENCY <span className="text-cyberYellow">{Math.floor(10 + Math.random() * 20)}ms</span></span>
          <span>UPTIME <span className="text-cyberYellow">{formatUptime(uptime)}</span></span>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          {/* Dashboard decorative panels */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {/* System Health */}
            <div className="border border-cyberYellow/20 bg-black/80 backdrop-blur-sm p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] text-cyberYellow/60 tracking-widest">SYS_HEALTH.EXE</span>
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-cyberYellow/20" />
                  <div className="w-2 h-2 bg-cyberYellow/40" />
                </div>
              </div>
              {/* Progress bar */}
              <div className="h-2 bg-cyberYellow/10 rounded-sm mb-3 overflow-hidden">
                <div className="h-full bg-cyberYellow transition-all duration-500 rounded-sm" style={{ width: `${Math.min(encryptionProgress, 100)}%` }} />
              </div>
              <div className="text-[9px] text-cyberYellow/40 space-y-1">
                <div>CORE_TEMP: 42°C</div>
                <div>MEM_LOAD: 12.4GB / 32GB</div>
                <div>SIGNAL_STRENGTH: 98.2%</div>
              </div>
              {/* Color blocks */}
              <div className="flex gap-2 mt-3">
                {['#2a2a00', '#3a3a00', '#4a4a00', '#5a5a00'].map((c, i) => (
                  <div key={i} className="w-10 h-10 rounded-sm" style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>

            {/* Security Camera / Terminal */}
            <div className="border border-cyberYellow/20 bg-black/80 backdrop-blur-sm p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] text-cyberYellow/60 tracking-widest">CAM_01 // SEC_VAULT</span>
              </div>
              <div
                ref={terminalRef}
                className="h-32 overflow-y-auto custom-scrollbar text-[9px] text-cyberYellow/30 leading-relaxed bg-black/50 p-2 border border-cyberYellow/10"
              >
                {terminalLogs.map((log, i) => (
                  <div key={i} className="terminal-line-appear">{log}</div>
                ))}
              </div>
              <div className="flex items-center justify-end mt-2 gap-2">
                <div className="h-px flex-1 bg-cyberYellow/10" />
                <span className="text-[8px] text-cyberYellow/30">▶ REC</span>
                <div className="w-2 h-2 rounded-full bg-glitchRed animate-pulse" />
              </div>
            </div>
          </div>

          {/* CRITICAL BREACH */}
          <div className="mb-8 flex justify-end">
            <div className="bg-glitchRed/90 text-white px-4 py-2 font-black text-xs md:text-sm tracking-widest animate-pulse flex items-center gap-2 skew-x-[-2deg]">
              <span>⚠</span>
              <span>CRITICAL_BREACH_DETECTED</span>
            </div>
          </div>

          {/* Decorative info panels */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
            {[
              { title: 'FREQ_PROFILE: A04h', lines: ['LEVEL: ALPHA-1', 'ID: IN-USER-CODE', 'STATUS: VERIFIED'] },
              { title: 'DATA_STREAM: READY', lines: [`TARGET: HACK_FUNC`, 'MODE: WRITE', 'PRIORITY: HIGH'] },
              { title: 'PROTOCOL_29x: FXC', lines: ['REVISION: 6.0.3', 'ACCESS: PUBLIC', 'OUTPUT: COMPACT'] },
            ].map((panel, i) => (
              <div key={i} className="border border-cyberYellow/15 bg-black/60 p-3 text-[9px] text-cyberYellow/30">
                <div className="text-cyberYellow/50 font-bold mb-1 tracking-wider">{panel.title}</div>
                {panel.lines.map((l, j) => <div key={j}>{l}</div>)}
              </div>
            ))}
          </div>

          {/* Module Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {modules.map((mod) => (
              <button
                key={mod.id}
                onClick={() => !mod.locked && navigate(mod.path)}
                disabled={mod.locked}
                className={`group relative border bg-black/50 backdrop-blur-sm p-6 md:p-8 text-center transition-all duration-300 ${
                  mod.locked
                    ? 'border-cyberYellow/10 opacity-50 cursor-not-allowed'
                    : 'border-cyberYellow/30 hover:border-cyberYellow hover:bg-cyberYellow/5 hover:shadow-[0_0_30px_rgba(255,251,0,0.15)] cursor-pointer hover:scale-[1.03]'
                }`}
              >
                {mod.locked && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/60 z-10">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-glitchRed/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                    </svg>
                  </div>
                )}
                <div className="text-cyberYellow/60 mb-4 flex justify-center group-hover:text-cyberYellow transition-colors">
                  {mod.icon}
                </div>
                <div className="text-xs md:text-sm font-black tracking-[0.15em] text-cyberYellow mb-2">
                  {mod.title}
                </div>
                <div className={`text-[9px] tracking-widest font-bold mb-3 ${mod.statusColor}`}>
                  [{mod.status}]
                </div>
                <div className="text-[10px] text-cyberYellow/40 leading-relaxed">
                  {mod.description}
                </div>
              </button>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-cyberYellow/10 pt-6">
            <div className="text-[9px] text-cyberYellow/30 tracking-widest">
              OPERATOR: {user?.name} // SESSION: {user?.id}
            </div>
            <button
              onClick={handleLogout}
              className="text-[10px] text-glitchRed/70 border border-glitchRed/30 px-4 py-2 tracking-widest font-bold hover:bg-glitchRed/10 hover:border-glitchRed transition-all"
            >
              ⏻ EXIT_SYSTEM
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
