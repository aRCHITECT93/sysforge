const FEATURES = [
  { icon:'◆', color:'blue',   title:'Deep Malware Scan',       desc:'Defender integration, registry run-key analysis, hosts file inspection, suspicious process detection, scheduled task audit.' },
  { icon:'■', color:'purple', title:'Full Hardware Profile',    desc:'CPU, GPU, RAM, NVMe, BIOS, TPM, network adapters — every component catalogued with specs and health status.' },
  { icon:'▲', color:'green',  title:'Evidence-Based Fixes',     desc:'Every action logged with category, reason, and academic/industry source. Intel, AMD, Microsoft docs, RFC standards cited.' },
  { icon:'▶', color:'orange', title:'Gaming Optimization',      desc:'HAGS, Nagle disable, power plan tuning, HPET removal, scheduler priority — all methods with published references.' },
  { icon:'▼', color:'red',    title:'Windows Debloat',          desc:'40+ AppX packages removed, telemetry neutered, DiagTrack disabled, QoS bandwidth fully restored to user traffic.' },
  { icon:'◈', color:'blue',   title:'Restore Point First',      desc:'System restore point created before any changes. Full rollback capability. Session ID tags every single operation.' },
];

const iconBg = { blue:'rgba(0,229,255,.08)', purple:'rgba(124,77,255,.08)', green:'rgba(0,230,118,.08)', orange:'rgba(255,109,0,.08)', red:'rgba(255,71,87,.08)' };
const iconCol = { blue:'var(--accent)', purple:'var(--accent2)', green:'var(--accent3)', orange:'var(--accent4)', red:'var(--red)' };

export function Home({ navigate, setShowDownload }) {
  return (
    <div style={{ animation:'fadeIn .3s ease' }}>
      <style>{`
        @keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulse  { 0%,100%{opacity:1} 50%{opacity:.3} }
        .feat-card:hover { background:var(--bg3)!important; }
        .btn-p:hover { background:#00cfea!important; transform:translateY(-1px); }
        .btn-s:hover { border-color:var(--accent)!important; background:rgba(0,229,255,.05)!important; }
      `}</style>

      {/* Hero */}
      <div style={{ textAlign:'center', padding:'80px 24px 56px', maxWidth:800, margin:'0 auto' }}>
        <div style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:11,
          fontFamily:'var(--fhead)', color:'var(--accent)', border:'1px solid var(--border)',
          borderRadius:100, padding:'5px 14px', marginBottom:28, letterSpacing:1 }}>
          <span style={{ width:6, height:6, borderRadius:'50%', background:'var(--accent)',
            display:'inline-block', animation:'pulse 1.5s ease infinite' }} />
          LIVE SYSTEM ANALYSIS PLATFORM
        </div>

        <h1 style={{ fontFamily:'var(--fhead)', fontSize:42, lineHeight:1.15, letterSpacing:-1,
          marginBottom:16, background:'linear-gradient(135deg,var(--text) 0%,var(--accent) 100%)',
          WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
          PC Intelligence<br />at the System Level
        </h1>

        <p style={{ fontSize:16, color:'var(--text2)', lineHeight:1.7, marginBottom:40, fontWeight:300 }}>
          Advanced diagnostics, malware removal, debloating, hardware profiling,<br />
          and evidence-based optimization — all in one platform.
        </p>

        <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
          <button className="btn-p" onClick={() => navigate('scan')}
            style={{ background:'var(--accent)', color:'var(--bg)', border:'none', padding:'13px 32px',
              borderRadius:8, fontFamily:'var(--fhead)', fontSize:13, letterSpacing:1,
              fontWeight:700, cursor:'pointer', transition:'all .2s' }}>
            Upload Scan Report
          </button>
          <button className="btn-s" onClick={() => setShowDownload(true)}
            style={{ background:'transparent', color:'var(--accent)', border:'1px solid var(--border)',
              padding:'13px 32px', borderRadius:8, fontFamily:'var(--fhead)', fontSize:13,
              letterSpacing:1, cursor:'pointer', transition:'all .2s' }}>
            Download Engine Script
          </button>
        </div>
      </div>

      {/* Feature Grid */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',
        gap:1, background:'var(--border2)', border:'1px solid var(--border2)', borderRadius:12,
        overflow:'hidden', maxWidth:920, margin:'0 auto 64px' }}>
        {FEATURES.map((f,i) => (
          <div key={i} className="feat-card" style={{ background:'var(--bg2)', padding:24, transition:'background .2s' }}>
            <div style={{ width:36, height:36, borderRadius:8, display:'flex', alignItems:'center',
              justifyContent:'center', marginBottom:12, fontSize:16,
              background:iconBg[f.color], color:iconCol[f.color] }}>{f.icon}</div>
            <div style={{ fontSize:13, fontWeight:600, marginBottom:6, color:'var(--text)' }}>{f.title}</div>
            <div style={{ fontSize:12, color:'var(--text2)', lineHeight:1.65 }}>{f.desc}</div>
          </div>
        ))}
      </div>

      {/* How it works */}
      <div style={{ maxWidth:900, margin:'0 auto', padding:'0 24px 80px' }}>
        <div style={{ fontFamily:'var(--fhead)', fontSize:11, color:'var(--accent)', letterSpacing:2, marginBottom:8 }}>HOW IT WORKS</div>
        <div style={{ fontFamily:'var(--fhead)', fontSize:22, color:'var(--text)', marginBottom:28, letterSpacing:-0.5 }}>Three steps to a clean system</div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:16 }}>
          {[
            { n:'01', title:'Download & Run', body:<>Run <code>SysForge-Engine.ps1</code> as Administrator. Creates a restore point, scans, repairs, and saves a JSON report to <code>%USERPROFILE%\SysForge\</code>.</> },
            { n:'02', title:'Upload Report',  body:<>Drop the generated <code>SysForge_Report_*.json</code> into the portal. Hardware profile, fix log, and issues parsed instantly — all client-side, nothing leaves your browser.</> },
            { n:'03', title:'Get Dashboard',  body:'Interactive dashboard shows everything fixed, every issue found, hardware specs vs. recommended tiers, and evidence-based upgrade paths with citations.' },
          ].map((step,i) => (
            <div key={i} style={{ background:'var(--bg2)', border:'1px solid var(--border2)', borderRadius:10, padding:22 }}>
              <div style={{ fontFamily:'var(--fhead)', fontSize:28, color:'var(--text3)', marginBottom:12 }}>{step.n}</div>
              <div style={{ fontSize:14, fontWeight:600, color:'var(--text)', marginBottom:10 }}>{step.title}</div>
              <div style={{ fontSize:12, color:'var(--text2)', lineHeight:1.75 }}>{step.body}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
