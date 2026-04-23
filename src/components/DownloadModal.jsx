export function DownloadModal({ onClose }) {
  const script = `# SysForge Engine v1.0\n# Run as Administrator in PowerShell:\n\nSet-ExecutionPolicy Bypass -Scope Process -Force\n.\\SysForge-Engine.ps1 -GamingMode\n\n# Output: %USERPROFILE%\\SysForge\\SysForge_Report_*.json\n# Upload that JSON to the portal for full analysis.`;

  function download() {
    const a = document.createElement('a');
    a.href = 'https://raw.githubusercontent.com/aRCHITECT93/sysforge/main/SysForge-Engine.ps1';
    a.download = 'SysForge-Engine.ps1';
    a.target = '_blank';
    a.click();
  }

  return (
    <div onClick={onClose} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,.82)',
      zIndex:200, display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <div onClick={e => e.stopPropagation()} style={{ background:'var(--bg2)',
        border:'1px solid rgba(0,229,255,0.2)', borderRadius:12, padding:32,
        maxWidth:520, width:'100%', position:'relative' }}>

        <button onClick={onClose} style={{ position:'absolute', top:16, right:16,
          background:'none', border:'none', color:'var(--text2)', fontSize:18, cursor:'pointer', lineHeight:1 }}>✕</button>

        <div style={{ fontFamily:'var(--fhead)', fontSize:15, color:'var(--accent)', marginBottom:8, letterSpacing:1 }}>
          GET SYSFORGE ENGINE
        </div>
        <div style={{ fontSize:13, color:'var(--text2)', lineHeight:1.7, marginBottom:20 }}>
          Run as Administrator on any Windows 10/11 PC. Creates a restore point first,
          then scans, repairs, and outputs a JSON report. Upload that report here for full portal analysis.
        </div>

        <div style={{ background:'var(--bg3)', borderRadius:8, padding:16, marginBottom:20,
          fontFamily:'monospace', fontSize:12, color:'var(--accent3)', lineHeight:1.8 }}>
          <div style={{ color:'var(--text3)', marginBottom:6 }}># PowerShell — run as Administrator:</div>
          <div>Set-ExecutionPolicy Bypass -Scope Process</div>
          <div>.\SysForge-Engine.ps1 -GamingMode</div>
          <div style={{ color:'var(--text3)', marginTop:8 }}># Report saved to %USERPROFILE%\SysForge\</div>
        </div>

        <div style={{ display:'flex', gap:8 }}>
          <button onClick={download} style={{ flex:1, background:'var(--accent)', color:'var(--bg)',
            border:'none', padding:'12px 0', borderRadius:8, fontFamily:'var(--fhead)',
            fontSize:13, letterSpacing:1, fontWeight:700, cursor:'pointer' }}>
            Download Script
          </button>
          <button onClick={onClose} style={{ background:'transparent', color:'var(--accent)',
            border:'1px solid var(--border)', padding:'12px 20px', borderRadius:8,
            fontFamily:'var(--fhead)', fontSize:13, letterSpacing:1, cursor:'pointer' }}>
            Close
          </button>
        </div>

        <div style={{ marginTop:16, fontSize:11, color:'var(--text3)', lineHeight:1.6 }}>
          Requires Windows 10/11 · PowerShell 5.1+ · Administrator privileges.
          Pure PowerShell — no compiled binaries, fully auditable source.
        </div>
      </div>
    </div>
  );
}
