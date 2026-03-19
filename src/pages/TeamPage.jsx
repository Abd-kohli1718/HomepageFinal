import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const STORAGE_KEY = 'neofuture_team';

const emptyMember = () => ({ name: '', email: '', phone: '', college: '', degree: '', branch: '' });

const TeamPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [deployed, setDeployed] = useState(false);
  const [deployAnimation, setDeployAnimation] = useState(false);

  const [leader, setLeader] = useState({ name: '', email: '', phone: '', college: '', degree: '', branch: '' });
  const [teamConfig, setTeamConfig] = useState({ teamName: '', github: '', linkedin: '', teamSize: 3 });
  const [teammates, setTeammates] = useState([emptyMember(), emptyMember()]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const data = JSON.parse(stored);
        setLeader(data.leader);
        setTeamConfig(data.config);
        setTeammates(data.teammates);
        setDeployed(true);
        setStep(3);
      } catch { /* ignore */ }
    }
  }, []);

  const handleTeamSizeChange = (size) => {
    const s = parseInt(size);
    setTeamConfig({ ...teamConfig, teamSize: s });
    const matesNeeded = s - 1;
    const current = [...teammates];
    while (current.length < matesNeeded) current.push(emptyMember());
    while (current.length > matesNeeded) current.pop();
    setTeammates(current);
  };

  const updateTeammate = (idx, field, value) => {
    const updated = [...teammates];
    updated[idx] = { ...updated[idx], [field]: value };
    setTeammates(updated);
  };

  const isStep1Valid = () => leader.name && leader.email && leader.phone && leader.college && leader.degree && leader.branch;
  const isStep2Valid = () => teamConfig.teamName && (teamConfig.teamSize === 3 || teamConfig.teamSize === 4);
  const isStep3Valid = () => teammates.every(m => m.name && m.email && m.phone && m.college && m.degree && m.branch);

  const handleDeploy = () => {
    setDeployAnimation(true);
    const data = { leader, config: teamConfig, teammates, deployedAt: Date.now() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    setTimeout(() => {
      setDeployed(true);
      setDeployAnimation(false);
    }, 2000);
  };

  const renderField = (label, value, onChange, disabled = false) => (
    <div className="mb-3">
      <label className="block text-[9px] text-cyberYellow/50 tracking-widest mb-1 uppercase">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="w-full bg-black/60 border border-cyberYellow/20 text-cyberYellow text-xs px-3 py-2 font-mono focus:border-cyberYellow focus:outline-none focus:shadow-[0_0_10px_rgba(255,251,0,0.2)] transition-all disabled:opacity-40 disabled:cursor-not-allowed placeholder:text-cyberYellow/20"
        placeholder={`Enter ${label.toLowerCase()}`}
      />
    </div>
  );

  const steps = [
    {
      title: '01 // LEADER_IDENTITY',
      subtitle: 'Register the team leader',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
          {renderField('FULL_NAME', leader.name, v => setLeader({ ...leader, name: v }), deployed)}
          {renderField('EMAIL', leader.email, v => setLeader({ ...leader, email: v }), deployed)}
          {renderField('PHONE', leader.phone, v => setLeader({ ...leader, phone: v }), deployed)}
          {renderField('COLLEGE', leader.college, v => setLeader({ ...leader, college: v }), deployed)}
          {renderField('DEGREE', leader.degree, v => setLeader({ ...leader, degree: v }), deployed)}
          {renderField('BRANCH', leader.branch, v => setLeader({ ...leader, branch: v }), deployed)}
        </div>
      ),
      valid: isStep1Valid(),
    },
    {
      title: '02 // TEAM_CONFIGURATION',
      subtitle: 'Set up your squad',
      content: (
        <div className="space-y-4">
          {renderField('TEAM_NAME', teamConfig.teamName, v => setTeamConfig({ ...teamConfig, teamName: v }), deployed)}
          {renderField('GITHUB_LINK', teamConfig.github, v => setTeamConfig({ ...teamConfig, github: v }), deployed)}
          {renderField('LINKEDIN_LINK', teamConfig.linkedin, v => setTeamConfig({ ...teamConfig, linkedin: v }), deployed)}
          <div>
            <label className="block text-[9px] text-cyberYellow/50 tracking-widest mb-2 uppercase">TEAM_SIZE (INCLUDING LEADER)</label>
            <div className="flex gap-3">
              {[3, 4].map(s => (
                <button
                  key={s}
                  onClick={() => !deployed && handleTeamSizeChange(s)}
                  disabled={deployed}
                  className={`px-6 py-3 text-sm font-black tracking-widest border transition-all ${
                    teamConfig.teamSize === s
                      ? 'bg-cyberYellow text-black border-cyberYellow shadow-[0_0_15px_rgba(255,251,0,0.4)]'
                      : 'bg-black text-cyberYellow/60 border-cyberYellow/20 hover:border-cyberYellow/60'
                  } disabled:opacity-40 disabled:cursor-not-allowed`}
                >
                  {s} MEMBERS
                </button>
              ))}
            </div>
          </div>
        </div>
      ),
      valid: isStep2Valid(),
    },
    {
      title: '03 // SQUAD_MEMBERS',
      subtitle: `Register ${teamConfig.teamSize - 1} teammate(s)`,
      content: (
        <div className="space-y-6">
          {teammates.map((mate, idx) => (
            <div key={idx} className="border border-cyberYellow/15 p-4 bg-black/30">
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-2 h-2 rounded-full ${mate.name ? 'bg-green-400' : 'bg-cyberYellow/30'}`} />
                <span className="text-[10px] text-cyberYellow/60 tracking-widest font-bold">UNIT_{String(idx + 2).padStart(2, '0')}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
                {renderField('NAME', mate.name, v => updateTeammate(idx, 'name', v), deployed)}
                {renderField('EMAIL', mate.email, v => updateTeammate(idx, 'email', v), deployed)}
                {renderField('PHONE', mate.phone, v => updateTeammate(idx, 'phone', v), deployed)}
                {renderField('COLLEGE', mate.college, v => updateTeammate(idx, 'college', v), deployed)}
                {renderField('DEGREE', mate.degree, v => updateTeammate(idx, 'degree', v), deployed)}
                {renderField('BRANCH', mate.branch, v => updateTeammate(idx, 'branch', v), deployed)}
              </div>
            </div>
          ))}
        </div>
      ),
      valid: isStep3Valid(),
    },
    {
      title: '04 // CONFIRMATION',
      subtitle: 'Review and deploy your team',
      content: (
        <div className="space-y-6">
          {/* Team summary */}
          <div className="border border-cyberYellow/20 p-4 bg-black/40">
            <div className="text-center mb-6">
              <div className={`text-xl md:text-2xl font-black tracking-[0.2em] mb-2 ${deployed ? 'text-green-400' : 'text-cyberYellow'}`}>
                TEAM_STATUS: {deployed ? 'DEPLOYED' : 'READY'}
              </div>
              <div className="text-[10px] text-cyberYellow/50 tracking-widest">
                {teamConfig.teamName} // {teamConfig.teamSize} MEMBERS
              </div>
            </div>

            {/* Leader */}
            <div className="border border-cyberYellow/10 p-3 mb-3 bg-black/30">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[8px] tracking-widest text-cyberYellow/40">COMMAND_ROOT</span>
                <span className="text-[8px] tracking-widest text-green-400">★ LEADER</span>
              </div>
              <div className="text-sm font-bold text-cyberYellow">{leader.name}</div>
              <div className="text-[9px] text-cyberYellow/40 mt-1">{leader.email} // {leader.college}</div>
            </div>

            {/* Teammates */}
            {teammates.map((m, i) => (
              <div key={i} className="border border-cyberYellow/10 p-3 mb-2 bg-black/30">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 rounded-full bg-green-400" />
                  <span className="text-[8px] tracking-widest text-cyberYellow/40">UNIT_{String(i + 2).padStart(2, '0')}</span>
                </div>
                <div className="text-sm font-bold text-cyberYellow">{m.name}</div>
                <div className="text-[9px] text-cyberYellow/40 mt-1">{m.email} // {m.college}</div>
              </div>
            ))}

            {/* Verified check */}
            <div className="mt-4 text-center text-green-400 text-xs tracking-widest font-bold">
              MEMBERS_VERIFIED ✔
            </div>
          </div>

          {/* Deploy button */}
          {!deployed && (
            <button
              onClick={handleDeploy}
              disabled={deployAnimation}
              className="w-full py-4 bg-cyberYellow text-black font-black text-sm tracking-[0.2em] uppercase transition-all hover:shadow-[0_0_30px_rgba(255,251,0,0.6)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
            >
              {deployAnimation ? (
                <span className="animate-pulse">DEPLOYING_TEAM...</span>
              ) : (
                'DEPLOY_TEAM'
              )}
            </button>
          )}

          {deployed && (
            <div className="text-center py-4">
              <div className="text-lg font-black text-green-400 tracking-[0.2em] mb-2">TEAM_DEPLOYED</div>
              <div className="text-[10px] text-cyberYellow/40 tracking-widest">Configuration locked. Submission module unlocked.</div>
            </div>
          )}
        </div>
      ),
      valid: true,
    },
  ];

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
          <span className="text-cyberYellow text-xs md:text-sm font-black tracking-[0.15em]">NEOFUTURE // SQUAD_V3.0</span>
        </div>
        <div className="flex items-center gap-2">
          {steps.map((_, i) => (
            <div key={i} className={`w-2 h-2 rounded-full transition-colors ${i <= step ? 'bg-cyberYellow' : 'bg-cyberYellow/20'}`} />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-8">
        <div className="max-w-3xl mx-auto">
          {/* Step header */}
          <div className="mb-6">
            <div className="text-[10px] text-cyberYellow/40 tracking-widest mb-1">{steps[step].subtitle}</div>
            <h1 className="text-lg md:text-2xl font-black text-cyberYellow tracking-[0.1em]">{steps[step].title}</h1>
          </div>

          {/* Step progress */}
          <div className="h-1 bg-cyberYellow/10 mb-8 rounded-sm overflow-hidden">
            <div
              className="h-full bg-cyberYellow transition-all duration-500"
              style={{ width: `${((step + 1) / steps.length) * 100}%` }}
            />
          </div>

          {/* Step content */}
          <div className="team-step-animate">
            {steps[step].content}
          </div>

          {/* Navigation */}
          {!deployed && (
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-cyberYellow/10">
              <button
                onClick={() => setStep(s => s - 1)}
                disabled={step === 0}
                className="text-[10px] text-cyberYellow/50 border border-cyberYellow/20 px-4 py-2 tracking-widest hover:border-cyberYellow/60 hover:text-cyberYellow transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                ← PREV_STEP
              </button>
              {step < steps.length - 1 && (
                <button
                  onClick={() => setStep(s => s + 1)}
                  disabled={!steps[step].valid}
                  className="text-[10px] text-black bg-cyberYellow px-6 py-2 font-bold tracking-widest hover:shadow-[0_0_15px_rgba(255,251,0,0.4)] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  NEXT_STEP →
                </button>
              )}
            </div>
          )}

          {deployed && (
            <div className="flex items-center justify-center gap-4 mt-8 pt-6 border-t border-cyberYellow/10">
              <button
                onClick={() => navigate('/dashboard')}
                className="text-[10px] text-cyberYellow border border-cyberYellow/30 px-6 py-2 tracking-widest hover:bg-cyberYellow/10 transition-all"
              >
                ← RETURN_TO_DASHBOARD
              </button>
              <button
                onClick={() => navigate('/submission')}
                className="text-[10px] text-black bg-cyberYellow px-6 py-2 font-bold tracking-widest hover:shadow-[0_0_15px_rgba(255,251,0,0.4)] transition-all"
              >
                PROCEED_TO_SUBMISSION →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeamPage;
