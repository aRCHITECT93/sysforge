import { useState } from 'react';

function Row({ label, value }) {
  return (
    <div style={{ display:'flex', justifyContent:'space-between', gap:12, marginBottom:5 }}>
      <span style={{ color:'var(--text3)', fontFamily:'var(--fhead)', fontSize:10, letterSpacing:.5, flexShrink:0 }}>{label.toUpperCase()}</span>
      <span style={{ textAlign:'right', color:'var(--text2)', fontSize:12, wordBreak:'break-all' }}>{value || '—'}</span>
    </div>
  );
}

function StatCard({ label, value, sub, accent }) {
  return (
    <div style={{ background:'var(--bg2)', border:'1px solid var(--border2)', borderRadius:10,
      padding:'16px 18px', position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', top:0, left:0, right:0, height:2, background:accent }} />
      <div style={{ fontFamily:'var(--fhead)', fontSize:11, color:'var(--text2)', letterSpacing:1,
        textTransform:'uppercase', marginBottom:8 }}>{label}</div>
      <div style={{ fontFamily:'var(--fhead)', fontSize:28, color:'var(--text)' }}>{value}</div>
      <div style={{ fontSize:11, color:'var(--text3)', marginTop:4 }}>{sub}</div>
    </div>
  );
}

const TABS = ['hardware','fixes','issues','recommendations'];
const TAB_LABELS = { hardware:'Hardware', fixes:'Fix Log', issues:'Issues', recommendations:'Recommendations' };

export function Dashboard({ data, navigate }) {
  const [tab, setTab] = useState('hardware');

  if (!data) {
    return (
      <div style={{ textAlign:'center', padding:'80px 24px' }}>
        <div style={{ fontFamily:'var(--fhead)', fontSize:14, color:'var(--text2)', marginBottom:16 }}>No scan data loaded</div>
        <button onClick={() => navigate('scan')} style={{ background:'var(--accent)', color:'var(--bg)',
          border:'none', padding:'12px 28px', borderRadius:8, fontFamily:'var(--fhead)',
          fontSize:13, letterSpacing:1, cursor:'pointer', fontWeight:700 }}>
          Go to Scan →
        </button>
      </div>
    );
  }

  const hw = data.Hardware || {};
  const fixed = data.FixedItems || [];
  const issues = data.Issues || [];
  const recs = data.Recommendations || [];
  const high = issues.filter(i => i.Severity === 'HIGH').length;
  const score = Math.max(0, Math.min(100, 100 - high*15 - (issues.length - high)*5));

  const statusColor = { FIXED:'var(--green)', CREATED:'var(--accent)', VERIFIED:'var(--accent2)', WARNING:'var(--amber)' };
  const sevColor    = { HIGH:'var(--red)', MEDIUM:'var(--amber)', LOW:'var(--accent3)' };

  function exportJSON() {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type:'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `SysForge_Report_${data.SessionID || 'export'}.json`;
    a.click();
  }

  return (
    <div style={{ padding:24, maxWidth:1100, margin:'0 auto', animation:'fadeIn .3s ease' }}>
      <style>{`@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}`}</style>

      {/* Header */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:28, flexWrap:'wrap', gap:12 }}>
        <div>
          <div style={{ fontFamily:'var(--fhead)', fontSize:18, color:'var(--text)', letterSpacing:1 }}>System Report</div>
          <div style={{ fontSize:12, color:'var(--text2)', marginTop:4 }}>
            Session:&nbsp;
            <span style={{ fontFamily:'var(--fhead)', color:'var(--accent)' }}>{data.SessionID}</span>
            &nbsp;·&nbsp;
            {data.EndTime ? new Date(data.EndTime).toLocaleString() : '—'}
          </div>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          <button onClick={exportJSON} style={{ background:'transparent', border:'1px solid var(--border)',
            color:'var(--text2)', fontFamily:'var(--fhead)', fontSize:11, padding:'6px 14px',
            borderRadius:100, letterSpacing:1, cursor:'pointer' }}>Export JSON</button>
          <button onClick={() => navigate('scan')} style={{ border:'1px solid var(--accent)',
            color:'var(--bg)', background:'var(--accent)', fontFamily:'var(--fhead)', fontSize:11,
            padding:'6px 14px', borderRadius:100, letterSpacing:1, cursor:'pointer', fontWeight:700 }}>
            New Scan ↺
          </button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))', gap:12, marginBottom:24 }}>
        <StatCard label="Items Fixed"     value={fixed.length}   sub="repairs & optimizations"     accent="var(--accent)" />
        <StatCard label="Issues Found"    value={issues.length}  sub={`${high} high severity`}      accent="var(--red)"    />
        <StatCard label="System Score"    value={score}          sub="out of 100"                   accent="var(--green)"  />
        <StatCard label="Duration"        value={data.DurationSeconds ? `${Math.round(data.DurationSeconds)}s` : '—'} sub="scan + repair" accent="var(--amber)" />
        <StatCard label="Recommendations" value={recs.length}    sub="upgrade paths found"          accent="var(--accent2)" />
      </div>

      {/* Tabs */}
      <div style={{ display:'flex', gap:2, borderBottom:'1px solid var(--border2)', marginBottom:20 }}>
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ background:'none', border:'none', padding:'10px 16px', cursor:'pointer',
              fontFamily:'var(--fbody)', fontSize:13, transition:'all .2s', marginBottom:-1,
              borderBottom: tab===t ? '2px solid var(--accent)' : '2px solid transparent',
              color: tab===t ? 'var(--accent)' : 'var(--text2)' }}>
            {TAB_LABELS[t]}
          </button>
        ))}
      </div>

      {/* HARDWARE TAB */}
      {tab === 'hardware' && (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:12 }}>
          {[
            { title:'CPU', badge: hw.CPU?.Cores >= 16 ? 'HIGH-END' : hw.CPU?.Cores >= 8 ? 'MID-RANGE' : 'ENTRY',
              badgeColor: hw.CPU?.Cores >= 16 ? 'var(--green)' : 'var(--accent)',
              rows:[['Name',hw.CPU?.Name],['Cores',`${hw.CPU?.Cores}C / ${hw.CPU?.LogicalCores}T`],
                    ['Frequency',`${hw.CPU?.MaxMHz} MHz max`],['Socket',hw.CPU?.Socket],['Architecture',hw.CPU?.Architecture]] },
            { title:'Memory', badge: (hw.RAM?.TotalGB||0)>=32 ? 'SUFFICIENT' : 'CONSIDER UPGRADE',
              badgeColor: (hw.RAM?.TotalGB||0)>=32 ? 'var(--green)' : 'var(--amber)',
              rows:[['Total',`${hw.RAM?.TotalGB} GB`],['Channels',hw.RAM?.Channels],
                    ...(hw.RAM?.Slots||[]).map((sl,i) => [`Slot ${i+1}`,`${sl.CapacityGB} GB ${sl.Type} @ ${sl.SpeedMHz} MHz`])] },
          ].map((card, i) => (
            <div key={i} style={{ background:'var(--bg2)', border:'1px solid var(--border2)', borderRadius:10, padding:'18px 20px' }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14 }}>
                <span style={{ fontFamily:'var(--fhead)', fontSize:12, color:'var(--text2)', letterSpacing:1 }}>{card.title.toUpperCase()}</span>
                <span style={{ fontSize:10, fontFamily:'var(--fhead)', padding:'3px 8px', borderRadius:100,
                  background:`${card.badgeColor}18`, color:card.badgeColor, border:`1px solid ${card.badgeColor}30` }}>
                  {card.badge}
                </span>
              </div>
              {card.rows.map(([l,v],j) => <Row key={j} label={l} value={v} />)}
            </div>
          ))}

          {/* GPUs */}
          <div style={{ background:'var(--bg2)', border:'1px solid var(--border2)', borderRadius:10, padding:'18px 20px' }}>
            <div style={{ fontFamily:'var(--fhead)', fontSize:12, color:'var(--text2)', letterSpacing:1, marginBottom:14 }}>GPU(S)</div>
            {(hw.GPUs||[]).map((g,i) => (
              <div key={i} style={{ marginBottom:10, paddingBottom:10, borderBottom: i < (hw.GPUs||[]).length-1 ? '1px solid rgba(255,255,255,.04)' : 'none' }}>
                <Row label="Name"    value={g.Name} />
                <Row label="VRAM"    value={`${Math.round((g.VRAM_MB||0)/1024*10)/10} GB`} />
                <Row label="Driver"  value={g.DriverVersion} />
                <Row label="Status"  value={g.Status} />
                <Row label="Refresh" value={g.RefreshRate ? `${g.RefreshRate} Hz` : '—'} />
              </div>
            ))}
          </div>

          {/* Storage */}
          <div style={{ background:'var(--bg2)', border:'1px solid var(--border2)', borderRadius:10, padding:'18px 20px' }}>
            <div style={{ fontFamily:'var(--fhead)', fontSize:12, color:'var(--text2)', letterSpacing:1, marginBottom:14 }}>STORAGE</div>
            {(hw.Storage||[]).map((s,i) => (
              <div key={i} style={{ marginBottom:10, paddingBottom:10, borderBottom: i < (hw.Storage||[]).length-1 ? '1px solid rgba(255,255,255,.04)' : 'none' }}>
                <Row label="Model"  value={s.Model} />
                <Row label="Size"   value={`${s.SizeGB} GB`} />
                <Row label="Type"   value={`${s.MediaType} / ${s.BusType}`} />
                <Row label="Health" value={s.HealthStatus} />
              </div>
            ))}
          </div>

          {/* System */}
          <div style={{ background:'var(--bg2)', border:'1px solid var(--border2)', borderRadius:10, padding:'18px 20px' }}>
            <div style={{ fontFamily:'var(--fhead)', fontSize:12, color:'var(--text2)', letterSpacing:1, marginBottom:14 }}>SYSTEM</div>
            <Row label="OS"          value={hw.OS?.Caption} />
            <Row label="Build"       value={hw.OS?.BuildNumber} />
            <Row label="Architecture"value={hw.OS?.Architecture} />
            <Row label="Motherboard" value={`${hw.Motherboard?.Manufacturer||''} ${hw.Motherboard?.Product||''}`} />
            <Row label="BIOS"        value={hw.BIOS?.Version} />
            <Row label="Secure Boot" value={hw.BIOS?.SecureBoot ? '✓ Enabled' : '✗ Disabled'} />
            <Row label="TPM"         value={hw.TPM?.Enabled ? `Enabled (v${hw.TPM?.Version})` : 'Disabled'} />
          </div>

          {/* Network */}
          <div style={{ background:'var(--bg2)', border:'1px solid var(--border2)', borderRadius:10, padding:'18px 20px' }}>
            <div style={{ fontFamily:'var(--fhead)', fontSize:12, color:'var(--text2)', letterSpacing:1, marginBottom:14 }}>NETWORK</div>
            {(hw.Network||[]).map((n,i) => (
              <div key={i} style={{ marginBottom:8 }}>
                <Row label="Adapter" value={n.Name} />
                <Row label="Type"    value={n.Type} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FIXES TAB */}
      {tab === 'fixes' && (
        <div style={{ background:'var(--bg2)', border:'1px solid var(--border2)', borderRadius:10, padding:'18px 20px' }}>
          {fixed.length === 0 && <div style={{ color:'var(--text2)', fontSize:13 }}>No fixes logged.</div>}
          {fixed.map((f, i) => {
            const col = statusColor[f.Status] || 'var(--text2)';
            return (
              <div key={i} style={{ display:'flex', alignItems:'flex-start', gap:12, padding:'12px 0',
                borderBottom: i < fixed.length-1 ? '1px solid rgba(255,255,255,.04)' : 'none' }}>
                <div style={{ width:8, height:8, borderRadius:'50%', background:col, flexShrink:0, marginTop:5 }} />
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:13, color:'var(--text)', fontWeight:500, marginBottom:3 }}>{f.Item}</div>
                  <div style={{ fontSize:11, color:'var(--text2)', lineHeight:1.6 }}>{f.Reason}</div>
                  <div style={{ fontSize:10, color:'var(--text3)', marginTop:4, fontFamily:'var(--fhead)' }}>
                    {f.Category} &nbsp;·&nbsp; {f.Action}
                  </div>
                </div>
                <span style={{ fontSize:10, fontFamily:'var(--fhead)', padding:'2px 8px', borderRadius:100,
                  background:`${col}18`, color:col, border:`1px solid ${col}28`, flexShrink:0 }}>
                  {f.Status}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* ISSUES TAB */}
      {tab === 'issues' && (
        <div style={{ background:'var(--bg2)', border:'1px solid var(--border2)', borderRadius:10, padding:'18px 20px' }}>
          {issues.length === 0 && (
            <div style={{ color:'var(--green)', fontSize:13, padding:'8px 0' }}>No issues found — system is clean.</div>
          )}
          {issues.map((iss, i) => {
            const col = sevColor[iss.Severity] || 'var(--text2)';
            return (
              <div key={i} style={{ display:'flex', alignItems:'flex-start', gap:12, padding:'12px 0',
                borderBottom: i < issues.length-1 ? '1px solid rgba(255,255,255,.04)' : 'none' }}>
                <div style={{ width:8, height:8, borderRadius:'50%', background:col, flexShrink:0, marginTop:5 }} />
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, color:'var(--text)', fontWeight:500, marginBottom:3 }}>{iss.Description}</div>
                  <div style={{ fontSize:10, color:'var(--text3)', fontFamily:'var(--fhead)' }}>
                    {iss.Category} &nbsp;·&nbsp; Severity: {iss.Severity}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* RECOMMENDATIONS TAB */}
      {tab === 'recommendations' && (
        <div>
          {recs.length === 0 && (
            <div style={{ color:'var(--green)', fontSize:13 }}>No upgrade recommendations — system meets current standards.</div>
          )}
          {recs.map((r, i) => (
            <div key={i} style={{ borderLeft:`2px solid var(--accent)`, padding:'14px 18px',
              borderRadius:'0 8px 8px 0', background:'rgba(0,229,255,.03)', marginBottom:10 }}>
              <div style={{ fontSize:12, fontWeight:600, color:'var(--text)', marginBottom:5 }}>Recommendation {i+1}</div>
              <div style={{ fontSize:12, color:'var(--text2)', lineHeight:1.7 }}>{r}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
