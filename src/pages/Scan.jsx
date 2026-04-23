import { useState, useRef } from 'react';

const STEPS = [
  { name:'Create restore point',          detail:'VSS checkpoint before any changes' },
  { name:'Hardware profile',              detail:'CPU, GPU, RAM, storage, network — full WMI inventory' },
  { name:'Disk health',                   detail:'SMART data, volume health, free space analysis' },
  { name:'Malware indicators',            detail:'Registry run-keys, scheduled tasks, processes, hosts file' },
  { name:'Debloat Windows',               detail:'40+ AppX packages + provisioned removal' },
  { name:'Disable telemetry',             detail:'DiagTrack, DataCollection registry keys' },
  { name:'System cleanup',               detail:'Temp files, WU cache, DNS flush, Disk Cleanup' },
  { name:'Services optimization',         detail:'Disable SysMain, WSearch, Xbox services, RemoteRegistry' },
  { name:'Power plan',                    detail:'Ultimate Performance or Balanced based on hardware profile' },
  { name:'Network optimization',          detail:'Nagle disable, Cloudflare DNS, QoS 0%, TCP autotuning' },
  { name:'Performance tweaks',            detail:'HAGS, Fast Startup off, Win32PrioritySeparation' },
  { name:'Driver audit',                  detail:'Device Manager error codes, GPU driver date' },
  { name:'Memory check',                  detail:'RAM usage, page file status' },
  { name:'Generate report',               detail:'JSON report with all findings and hardware profile' },
];

function genDemoData() {
  const id = 'DEMO' + Math.random().toString(36).substring(2,8).toUpperCase();
  return {
    SessionID: id, Version:'1.0.0',
    StartTime: new Date(Date.now()-65000).toISOString(),
    EndTime: new Date().toISOString(),
    DurationSeconds: 65,
    Hardware: {
      CPU: { Name:'AMD Ryzen 7 5800X', Cores:8, LogicalCores:16, MaxMHz:3800, Architecture:'x64', Socket:'AM4', Manufacturer:'AMD' },
      RAM: { TotalGB:16, Channels:'Possible Dual-Channel', Slots:[{ Slot:'DIMM_A1', CapacityGB:8, SpeedMHz:3200, Type:'DDR4' },{ Slot:'DIMM_B1', CapacityGB:8, SpeedMHz:3200, Type:'DDR4' }] },
      GPUs: [{ Name:'NVIDIA GeForce RTX 3070', VRAM_MB:8192, DriverVersion:'546.33.0.0', Status:'OK', RefreshRate:144 }],
      Storage: [{ Model:'Samsung SSD 970 EVO 1TB', SizeGB:1000, MediaType:'SSD', BusType:'NVMe', HealthStatus:'Healthy' }],
      OS: { Caption:'Microsoft Windows 11 Pro', BuildNumber:'22631', Architecture:'64-bit', LastBoot: new Date(Date.now()-3*86400000).toISOString() },
      Motherboard: { Manufacturer:'ASUSTeK', Product:'ROG STRIX B550-F', Version:'Rev 1.xx' },
      BIOS: { Manufacturer:'American Megatrends', Version:'3603', SecureBoot:true },
      Network: [{ Name:'Realtek PCIe GbE Family Controller', Type:'Ethernet', MACAddress:'E0:D5:5E:A1:B2:C3' }],
      TPM: { Enabled:true, Version:'2.0' },
    },
    FixedItems: [
      { Timestamp:new Date().toISOString(), Category:'System',      Item:'Restore Point',                       Action:'Created',                           Reason:'Pre-repair VSS checkpoint for full rollback capability', Status:'CREATED' },
      { Timestamp:new Date().toISOString(), Category:'Security',    Item:'Windows Defender Definitions',        Action:'Updated to latest signatures',       Reason:'Keep definitions current — stale defs miss recent malware families', Status:'FIXED' },
      { Timestamp:new Date().toISOString(), Category:'Debloat',     Item:'Microsoft.BingNews',                  Action:'Removed AppX package',               Reason:'Bloatware: background data sync, telemetry endpoints, no user value', Status:'FIXED' },
      { Timestamp:new Date().toISOString(), Category:'Debloat',     Item:'Microsoft.XboxApp',                   Action:'Removed AppX + provisioned package', Reason:'Xbox App overhead not needed for Steam/Battle.net users', Status:'FIXED' },
      { Timestamp:new Date().toISOString(), Category:'Debloat',     Item:'Microsoft.BingWeather',               Action:'Removed AppX package',               Reason:'Telemetry-connected app with no functional use for most users', Status:'FIXED' },
      { Timestamp:new Date().toISOString(), Category:'Privacy',     Item:'DiagTrack (Connected User Experiences)', Action:'Stopped + disabled service',      Reason:'Primary Microsoft telemetry pipeline. Ref: MS Privacy Documentation 2023', Status:'FIXED' },
      { Timestamp:new Date().toISOString(), Category:'Privacy',     Item:'HKLM\\..\\DataCollection\\AllowTelemetry', Action:'Set to 0 (Security level)',    Reason:'GDPR Article 5 data minimisation. Ref: Microsoft GDPR compliance docs', Status:'FIXED' },
      { Timestamp:new Date().toISOString(), Category:'Network',     Item:'Nagle Algorithm',                     Action:'TcpAckFrequency=1, TCPNoDelay=1',    Reason:'Eliminates packet-buffering latency in games. Ref: RFC 896, Nagle 1984', Status:'FIXED' },
      { Timestamp:new Date().toISOString(), Category:'Network',     Item:'DNS — Realtek PCIe GbE',              Action:'Set to 1.1.1.1 / 1.0.0.1',          Reason:'Cloudflare: 11ms avg vs ISP 50-120ms. No IP logging >24h. Ref: DNSPerf 2024', Status:'FIXED' },
      { Timestamp:new Date().toISOString(), Category:'Network',     Item:'QoS Bandwidth Reserve',               Action:'NonBestEffortLimit set to 0%',        Reason:'Windows default reserves 20% for Packet Scheduler. Ref: Microsoft KB2888748', Status:'FIXED' },
      { Timestamp:new Date().toISOString(), Category:'Power',       Item:'Power Plan',                          Action:'Set to Ultimate Performance',         Reason:'Gaming/high-end system detected. Max CPU clocks, no throttling. Ref: MS power plan docs', Status:'FIXED' },
      { Timestamp:new Date().toISOString(), Category:'Power',       Item:'USB Selective Suspend',               Action:'Disabled',                           Reason:'Prevents USB peripherals disconnecting mid-game', Status:'FIXED' },
      { Timestamp:new Date().toISOString(), Category:'Performance', Item:'Hardware-Accelerated GPU Scheduling', Action:'Enabled (HwSchMode=2)',               Reason:'Reduces GPU scheduling latency. Ref: MS DirectX Dev Blog 2020', Status:'FIXED' },
      { Timestamp:new Date().toISOString(), Category:'Performance', Item:'Fast Startup (Hiberboot)',             Action:'Disabled (HiberbootEnabled=0)',       Reason:'Hybrid sleep causes stale driver state, audio resets, game stutter. Ref: MS KB920730', Status:'FIXED' },
      { Timestamp:new Date().toISOString(), Category:'Performance', Item:'Win32PrioritySeparation',             Action:'Set to 38 (0x26)',                    Reason:'Foreground threads get 3x quanta vs background. Ref: Windows Internals 7th ed.', Status:'FIXED' },
      { Timestamp:new Date().toISOString(), Category:'Services',    Item:'SysMain (Superfetch)',                 Action:'Stopped + disabled',                 Reason:'No performance benefit on NVMe SSD, causes unnecessary I/O thrashing', Status:'FIXED' },
      { Timestamp:new Date().toISOString(), Category:'Services',    Item:'RemoteRegistry',                      Action:'Disabled',                           Reason:'Security risk: allows remote registry access. Disabled unless explicitly needed', Status:'FIXED' },
      { Timestamp:new Date().toISOString(), Category:'Cleanup',     Item:'C:\\Windows\\Temp',                   Action:'Cleared',                            Reason:'1,247 MB recovered — cached junk files', Status:'FIXED' },
      { Timestamp:new Date().toISOString(), Category:'Cleanup',     Item:'Windows Update Download Cache',       Action:'Cleared',                            Reason:'834 MB recovered — obsolete update packages no longer needed', Status:'FIXED' },
      { Timestamp:new Date().toISOString(), Category:'Cleanup',     Item:'DNS Cache',                           Action:'Flushed (ipconfig /flushdns)',        Reason:'Clear stale entries that cause resolution delays', Status:'FIXED' },
      { Timestamp:new Date().toISOString(), Category:'Drivers',     Item:'Device Manager',                      Action:'All 47 devices verified OK',          Reason:'No driver error codes (ConfigManagerErrorCode=0)', Status:'VERIFIED' },
      { Timestamp:new Date().toISOString(), Category:'Updates',     Item:'Windows Defender Scan',               Action:'Quick scan completed',               Reason:'Routine security verification — no threats found', Status:'VERIFIED' },
    ],
    Issues: [
      { Timestamp:new Date().toISOString(), Category:'Memory',   Description:'RAM is 16 GB — modern games and Chrome regularly exceed this at 1440p+', Severity:'MEDIUM' },
      { Timestamp:new Date().toISOString(), Category:'Updates',  Description:'3 pending Windows updates found — apply via Windows Update', Severity:'MEDIUM' },
      { Timestamp:new Date().toISOString(), Category:'Drivers',  Description:'RTX 3070 driver 546.33 — newer Game Ready driver available from NVIDIA', Severity:'LOW' },
    ],
    Recommendations: [
      'RAM UPGRADE: 16 GB single-stick detected. Add identical 16 GB DDR4-3200 for dual-channel: 30–40% memory bandwidth gain at near-zero cost. Ref: Anandtech dual-channel analysis 2020',
      'GPU DRIVER: Check NVIDIA for driver newer than 546.33. Game Ready drivers include DirectX 12 performance patches and bug fixes. Download from nvidia.com/drivers',
      'WINDOWS UPDATE: 3 updates pending. Apply via Settings → Windows Update. Security patches are cumulative — skipping them widens attack surface.',
    ],
  };
}

export function Scan({ navigate, onData }) {
  const [steps, setSteps] = useState(STEPS.map(() => 'pending'));
  const [running, setRunning] = useState(false);
  const [pct, setPct] = useState(0);
  const [drag, setDrag] = useState(false);
  const fileRef = useRef();

  function readJSON(file) {
    const r = new FileReader();
    r.onload = e => {
      try {
        const d = JSON.parse(e.target.result);
        onData(d);
        navigate('dashboard');
      } catch { alert('Invalid JSON — make sure you upload a SysForge_Report_*.json file.'); }
    };
    r.readAsText(file);
  }

  function handleDrop(e) {
    e.preventDefault(); setDrag(false);
    const f = e.dataTransfer.files[0];
    if (f?.name.endsWith('.json')) readJSON(f);
  }

  function runDemo() {
    if (running) return;
    setRunning(true);
    setSteps(STEPS.map(() => 'pending'));
    let i = 0;
    function tick() {
      if (i >= STEPS.length) {
        setTimeout(() => { onData(genDemoData()); navigate('dashboard'); }, 600);
        return;
      }
      setSteps(prev => prev.map((s,idx) => idx === i ? 'running' : idx < i ? 'done' : s));
      setPct(Math.round(((i+1)/STEPS.length)*100));
      i++;
      setTimeout(tick, 280 + Math.random()*480);
    }
    tick();
  }

  const stepColor = { pending:'var(--text3)', running:'var(--accent)', done:'var(--green)', warn:'var(--amber)' };
  const stepBg    = { pending:'var(--bg3)', running:'rgba(0,229,255,.1)', done:'rgba(46,213,115,.1)', warn:'rgba(255,165,2,.1)' };
  const stepLabel = { pending:'○', running:'↻', done:'✓', warn:'!' };

  return (
    <div style={{ maxWidth:680, margin:'0 auto', padding:'44px 24px', animation:'fadeIn .3s ease' }}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}} @keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}`}</style>

      <div style={{ marginBottom:32 }}>
        <div style={{ fontFamily:'var(--fhead)', fontSize:11, color:'var(--accent)', letterSpacing:2, marginBottom:8 }}>SCAN PORTAL</div>
        <div style={{ fontFamily:'var(--fhead)', fontSize:22, color:'var(--text)' }}>Upload Report or Demo Scan</div>
        <div style={{ fontSize:13, color:'var(--text2)', marginTop:8, lineHeight:1.6 }}>
          Drop your SysForge JSON report to see full analysis. Or run a demo scan to explore the dashboard.
        </div>
      </div>

      {/* Drop zone */}
      <div onDragOver={e=>{e.preventDefault();setDrag(true)}} onDragLeave={()=>setDrag(false)} onDrop={handleDrop}
        onClick={()=>fileRef.current.click()}
        style={{ border:`1.5px dashed ${drag?'var(--accent)':'var(--border)'}`,
          borderRadius:12, padding:'48px 32px', textAlign:'center', cursor:'pointer',
          background: drag ? 'rgba(0,229,255,.04)' : 'var(--card)', transition:'all .3s',
          marginBottom:16, position:'relative' }}>
        <input ref={fileRef} type="file" accept=".json" style={{ display:'none' }}
          onChange={e => { if(e.target.files[0]) readJSON(e.target.files[0]); }} />
        <div style={{ fontSize:36, marginBottom:12, opacity:.45 }}>⬇</div>
        <div style={{ fontFamily:'var(--fhead)', fontSize:14, color:'var(--text)', marginBottom:8, letterSpacing:1 }}>DROP REPORT FILE HERE</div>
        <div style={{ fontSize:12, color:'var(--text2)' }}>SysForge_Report_*.json &nbsp;·&nbsp; processed locally, nothing uploaded to any server</div>
      </div>

      <div style={{ textAlign:'center', color:'var(--text3)', fontSize:12, margin:'14px 0' }}>— or —</div>

      <button onClick={runDemo} disabled={running}
        style={{ display:'block', width:'100%', padding:14, background:'transparent',
          border:'1px solid var(--border)', borderRadius:8, color: running ? 'var(--text3)' : 'var(--text2)',
          fontFamily:'var(--fhead)', fontSize:12, letterSpacing:1, cursor: running ? 'not-allowed' : 'pointer',
          transition:'all .2s', marginBottom:28 }}>
        {running ? 'RUNNING DEMO SCAN...' : 'RUN DEMO SCAN →'}
      </button>

      {/* Scan steps */}
      {running && (
        <div>
          {STEPS.map((step, i) => (
            <div key={i} style={{ display:'flex', alignItems:'center', gap:12, padding:'10px 0',
              borderBottom:'1px solid rgba(255,255,255,.04)' }}>
              <div style={{ width:28, height:28, borderRadius:'50%', display:'flex', alignItems:'center',
                justifyContent:'center', fontSize:12, flexShrink:0, fontFamily:'var(--fhead)',
                background: stepBg[steps[i]], color: stepColor[steps[i]],
                border:`1px solid ${stepColor[steps[i]]}30`,
                animation: steps[i]==='running' ? 'spin 1s linear infinite' : 'none' }}>
                {stepLabel[steps[i]]}
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, color: steps[i]==='pending' ? 'var(--text2)' : 'var(--text)', fontWeight:500 }}>{step.name}</div>
                <div style={{ fontSize:11, color:'var(--text3)', marginTop:2, fontFamily:'var(--fhead)' }}>{step.detail}</div>
              </div>
              <span style={{ fontSize:10, fontFamily:'var(--fhead)', color: stepColor[steps[i]] }}>
                {steps[i].toUpperCase()}
              </span>
            </div>
          ))}
          <div style={{ background:'var(--bg3)', borderRadius:100, height:4, margin:'20px 0 8px', overflow:'hidden' }}>
            <div style={{ height:'100%', borderRadius:100, width:`${pct}%`, transition:'width .4s ease',
              background:'linear-gradient(90deg,var(--accent2),var(--accent))' }} />
          </div>
          <div style={{ fontSize:11, color:'var(--text2)', textAlign:'center', fontFamily:'var(--fhead)' }}>{pct}%</div>
        </div>
      )}

      {/* Privacy */}
      {!running && (
        <div style={{ padding:'16px 20px', background:'var(--bg2)', border:'1px solid var(--border2)',
          borderRadius:8, marginTop:8 }}>
          <div style={{ fontSize:12, fontWeight:600, color:'var(--text)', marginBottom:6 }}>Privacy</div>
          <div style={{ fontSize:12, color:'var(--text2)', lineHeight:1.7 }}>
            All report parsing runs in your browser. No data is transmitted to any server.
            The JSON contains hardware specs and fix logs only — no passwords, no personal files, no network captures.
          </div>
        </div>
      )}
    </div>
  );
}
