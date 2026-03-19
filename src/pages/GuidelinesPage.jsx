import React from 'react';
import { useNavigate } from 'react-router-dom';

const GuidelinesPage = () => {
  const navigate = useNavigate();

  const sections = [
    {
      id: '01',
      title: 'OVERVIEW_&_ELIGIBILITY',
      content: (
        <div className="space-y-3">
          <p className="text-cyberYellow/60 text-xs leading-relaxed">
            Join the next wave of innovation. We welcome creative minds from various engineering and tech backgrounds.
          </p>
          <ul className="text-[10px] text-cyberYellow/50 space-y-1 list-none">
            <li>● All Engineering Students (B.E / B.Tech)</li>
            <li>● B.Sc. CS / IT / BCA Graduates</li>
            <li>● Independent Developers & Research Units</li>
          </ul>
          <div className="flex items-center gap-4 mt-3">
            <div className="border border-cyberYellow/20 p-3 text-center flex-1">
              <div className="text-lg font-black text-cyberYellow">MODE</div>
              <div className="text-[8px] text-cyberYellow/40 tracking-widest">ON_SITE_PARTICIPATION</div>
            </div>
            <div className="border border-cyberYellow/20 p-3 text-center flex-1">
              <div className="text-[8px] text-cyberYellow/40 tracking-widest">LOCATION</div>
              <div className="text-[10px] text-cyberYellow/60 mt-1">ON-SITE CAMPUS</div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: '02',
      title: 'TEAM_FORMATION',
      content: (
        <div className="space-y-3">
          <div className="text-center">
            <div className="text-4xl font-black text-cyberYellow">3-4</div>
            <div className="text-[9px] text-cyberYellow/40 tracking-widest">MEMBERS_PER_TEAM</div>
          </div>
          <p className="text-cyberYellow/50 text-[10px] leading-relaxed">
            Build your squad. You can form teams with members from different colleges. Designate one leader for all communications.
          </p>
          <div className="grid grid-cols-3 gap-2 text-center text-[8px] text-cyberYellow/30 tracking-widest">
            <div className="border border-cyberYellow/10 p-2">PRE.</div>
            <div className="border border-cyberYellow/10 p-2">FORM / TEAM</div>
            <div className="border border-cyberYellow/10 p-2">CROSS</div>
          </div>
          <button
            onClick={() => navigate('/team')}
            className="w-full mt-2 text-[10px] text-black bg-cyberYellow py-2 font-bold tracking-widest hover:shadow-[0_0_15px_rgba(255,251,0,0.4)] transition-all"
          >
            REGISTER_NOW
          </button>
        </div>
      ),
    },
    {
      id: '03',
      title: 'HACKATHON_TRACKS',
      fullWidth: true,
      content: (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            { icon: '🎓', title: 'SMART CAMPUS & STUDENT EXPERIENCE', desc: 'IoT, automation, campus life, student apps' },
            { icon: '🤖', title: 'INTELLIGENT SYSTEMS AI & GAMIFIED EXPERIENCES', desc: 'Model synthesis, game dev, AI interaction and focus' },
            { icon: '🌾', title: 'RURAL INNOVATION & AGRITECH', desc: 'Precision farming, sustainable tech, rural solutions' },
            { icon: '🔒', title: 'CYBERSECURITY FINTECH & DIGITAL TRUST', desc: 'Blockchain, smart payment, privacy, APIs' },
            { icon: '💊', title: 'HEALTHTECH & WELLBEING', desc: 'Tele-medicine, bio-data, EHR, mental health tools' },
            { icon: '🚀', title: 'OPEN INNOVATION', desc: 'Arbitrary innovation, creative problem solving' },
          ].map((track, i) => (
            <div key={i} className="border border-cyberYellow/15 bg-black/40 p-4 hover:border-cyberYellow/40 transition-all group">
              <div className="text-xl mb-2">{track.icon}</div>
              <div className="text-[10px] text-cyberYellow font-bold tracking-wider leading-tight mb-2">{track.title}</div>
              <div className="text-[9px] text-cyberYellow/30 leading-relaxed">{track.desc}</div>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: '04',
      title: 'EVALUATION_PHASES',
      content: (
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-3 h-3 rounded-full bg-cyberYellow/40 mt-1 flex-shrink-0" />
            <div>
              <div className="text-xs text-cyberYellow font-bold tracking-wider">ROUND 01: IDEA SUBMISSION</div>
              <div className="text-[9px] text-cyberYellow/40 mt-1">Submit your project blueprints and conceptual designs for review.</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-3 h-3 rounded-full bg-cyberYellow mt-1 flex-shrink-0" />
            <div>
              <div className="text-xs text-cyberYellow font-bold tracking-wider">FINAL PHASE: 24H BUILD</div>
              <div className="text-[9px] text-cyberYellow/40 mt-1">On-site coding marathon. Deploy a working prototype within 24 hours.</div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: '05',
      title: 'EVENT_SCHEDULE',
      content: (
        <div className="space-y-3">
          {[
            { event: 'REGISTRATION & OPENING', time: '09:00 AM - 10:30 AM' },
            { event: 'CODING MARATHON START', time: '11:00 AM  (Day 01)' },
            { event: 'FINAL PITCH & DEMOS', time: '10:00 AM  (Day 02)' },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between border-b border-cyberYellow/10 pb-2">
              <span className="text-[10px] text-cyberYellow/60 font-bold tracking-wider">{item.event}</span>
              <span className="text-[10px] text-cyberYellow/40">{item.time}</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: '06',
      title: 'PRIZES_&_RECOGNITION',
      highlight: true,
      content: (
        <div className="space-y-3">
          <div className="text-3xl font-black text-cyberYellow">₹50,000+</div>
          <div className="text-[9px] text-cyberYellow/40 tracking-widest">TOTAL PRIZE POOL DISTRIBUTION</div>
          <div className="grid grid-cols-2 gap-3 mt-4 text-center text-[9px]">
            <div>
              <div className="text-cyberYellow/40">WINNERS</div>
              <div className="text-cyberYellow font-bold mt-1">ELITE TROPHIES</div>
            </div>
            <div>
              <div className="text-cyberYellow/40">FINALISTS</div>
              <div className="text-cyberYellow font-bold mt-1">VERIFIED CERTIFICATES</div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: '07',
      title: 'RULES_&_CONDUCT',
      content: (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="border border-glitchRed/20 bg-glitchRed/5 p-3">
            <div className="text-[9px] text-glitchRed font-bold tracking-wider mb-1">NO PLAGIARISM</div>
            <div className="text-[8px] text-cyberYellow/30 leading-relaxed">All code must be original. Using stolen source results in instant disqualification.</div>
          </div>
          <div className="border border-cyberYellow/20 bg-cyberYellow/5 p-3">
            <div className="text-[9px] text-cyberYellow font-bold tracking-wider mb-1">JUDGES' VERDICT</div>
            <div className="text-[8px] text-cyberYellow/30 leading-relaxed">Decisions are final. We do not accept appeals regarding the evaluation process.</div>
          </div>
        </div>
      ),
    },
    {
      id: '08',
      title: 'WHAT_TO_BRING',
      fullWidth: true,
      content: (
        <div>
          <div className="text-[10px] text-cyberYellow/40 tracking-widest mb-3">ESSENTIAL GEAR MANIFEST</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { icon: '💻', label: 'LAPTOP & CHARGER' },
              { icon: '🪪', label: 'STUDENT ID CARD' },
              { icon: '🔌', label: 'EXTENSION CORD' },
            ].map((item, i) => (
              <div key={i} className="border border-cyberYellow/15 p-3 flex items-center gap-3 hover:border-cyberYellow/40 transition-all">
                <span className="text-lg">{item.icon}</span>
                <span className="text-[10px] text-cyberYellow/60 font-bold tracking-wider">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="fixed inset-0 bg-black overflow-hidden font-mono flex flex-col">
      <div className="auth-scanline-overlay" />

      {/* Background grid */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,251,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,251,0,0.1) 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex-1 overflow-y-auto custom-scrollbar">
        {/* Header / Title */}
        <div className="sticky top-0 z-20 bg-black/90 backdrop-blur-sm border-b border-cyberYellow/20 px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => navigate('/dashboard')}
            className="text-cyberYellow/60 hover:text-cyberYellow transition-colors text-xs tracking-widest"
          >
            ← DASHBOARD
          </button>
          <div className="text-[9px] text-cyberYellow/30 tracking-widest border border-cyberYellow/10 px-3 py-1">
            STATUS: SYSTEM_ACTIVE // ACCESS_GRANTED
          </div>
        </div>

        <div className="p-4 md:p-8 max-w-5xl mx-auto">
          {/* Title */}
          <div className="text-center mb-8 md:mb-12">
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-black text-cyberYellow tracking-[0.1em] leading-tight mb-3 extreme-glitch" data-text="GUIDELINES_TERMINAL // MISSION_PROTOCOLS">
              GUIDELINES_TERMINAL //<br />MISSION_PROTOCOLS
            </h1>
            <div className="text-[9px] text-cyberYellow/30 tracking-[0.3em]">
              NEOFUTURE 2026 // PARTICIPANT ONBOARDING V.1.0
            </div>
          </div>

          {/* Sections */}
          <div className="space-y-4">
            {sections.map((section) => (
              <div
                key={section.id}
                className={`border bg-black/60 backdrop-blur-sm transition-all hover:border-cyberYellow/40 ${
                  section.highlight
                    ? 'border-cyberYellow/40 bg-cyberYellow/5'
                    : 'border-cyberYellow/15'
                } ${section.fullWidth ? 'col-span-full' : ''}`}
              >
                <div className="p-4 md:p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-cyberYellow/30 text-[10px] font-mono">{section.id}</span>
                    <h2 className="text-sm md:text-base font-black text-cyberYellow tracking-[0.1em]">{section.title}</h2>
                  </div>
                  {section.content}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom */}
          <div className="mt-8 text-center text-[9px] text-cyberYellow/20 tracking-[0.3em] pb-8">
            END_OF_TRANSMISSION // NEOFUTURE_2026
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuidelinesPage;
