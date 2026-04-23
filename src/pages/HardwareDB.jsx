import { useState, useMemo } from 'react';
import { HW_DB, TIER_COLORS } from '../data';
import { getBadgeStyle } from '../styles';

const CATS = ['all','cpu','gpu','ram','storage','psu'];
const CAT_LABELS = { all:'All', cpu:'CPU', gpu:'GPU', ram:'RAM', storage:'Storage', psu:'PSU' };

export function HardwareDB() {
  const [cat, setCat]     = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return HW_DB.filter(h =>
      (cat === 'all' || h.cat === cat) &&
      (h.name.toLowerCase().includes(q) || h.brand.toLowerCase().includes(q) || h.specs.toLowerCase().includes(q))
    );
  }, [cat, query]);

  return (
    <div style={{ padding:24, maxWidth:1100, margin:'0 auto', animation:'fadeIn .3s ease' }}>
      <style>{`@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}} .hwcard:hover{border-color:rgba(0,229,255,.3)!important;background:rgba(0,229,255,.03)!important;}`}</style>

      <div style={{ marginBottom:24 }}>
        <div style={{ fontFamily:'var(--fhead)', fontSize:11, color:'var(--accent)', letterSpacing:2, marginBottom:8 }}>HARDWARE INTELLIGENCE</div>
        <div style={{ fontFamily:'var(--fhead)', fontSize:22, color:'var(--text)' }}>Component Database</div>
        <div style={{ fontSize:13, color:'var(--text2)', marginTop:6, lineHeight:1.6 }}>
          Benchmark scores, TDPs, and tier ratings. Data sourced from manufacturer specs,
          TechPowerUp GPU database, UserBenchmark, and Tom's Hardware hierarchy charts.
        </div>
      </div>

      <input value={query} onChange={e => setQuery(e.target.value)}
        placeholder="Search CPUs, GPUs, RAM, storage..."
        style={{ width:'100%', background:'var(--bg2)', border:'1px solid var(--border2)',
          borderRadius:8, padding:'12px 16px', color:'var(--text)', fontFamily:'var(--fbody)',
          fontSize:14, marginBottom:16, outline:'none', transition:'border-color .2s' }}
        onFocus={e => e.target.style.borderColor = 'var(--accent)'}
        onBlur={e => e.target.style.borderColor = 'var(--border2)'}
      />

      <div style={{ display:'flex', gap:8, marginBottom:20, flexWrap:'wrap' }}>
        {CATS.map(c => (
          <button key={c} onClick={() => setCat(c)}
            style={{ background: cat===c ? 'rgba(0,229,255,.08)' : 'var(--bg2)',
              border: cat===c ? '1px solid var(--accent)' : '1px solid var(--border2)',
              borderRadius:100, padding:'6px 14px', fontSize:12, cursor:'pointer',
              color: cat===c ? 'var(--accent)' : 'var(--text2)',
              fontFamily:'var(--fhead)', letterSpacing:.5, transition:'all .2s' }}>
            {CAT_LABELS[c]}
          </button>
        ))}
        <span style={{ marginLeft:'auto', fontSize:12, color:'var(--text3)', alignSelf:'center', fontFamily:'var(--fhead)' }}>
          {filtered.length} components
        </span>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))', gap:12 }}>
        {filtered.map((h, i) => (
          <div key={i} className="hwcard" style={{ background:'var(--bg2)', border:'1px solid var(--border2)',
            borderRadius:10, padding:'16px 18px', cursor:'default', transition:'all .2s' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:10 }}>
              <div>
                <div style={{ fontSize:13, fontWeight:600, color:'var(--text)', lineHeight:1.3 }}>{h.name}</div>
                <div style={{ fontSize:11, color:'var(--text3)', marginTop:3, fontFamily:'var(--fhead)', display:'flex', alignItems:'center', gap:8 }}>
                  {h.brand}
                  <span style={{ ...Object.fromEntries(getBadgeStyle(h.tier).split(';').filter(Boolean).map(r => r.split(':').map(s=>s.trim()))) }}>
                    {h.tier.toUpperCase()}
                  </span>
                </div>
              </div>
              <div style={{ textAlign:'right', flexShrink:0 }}>
                <div style={{ fontFamily:'var(--fhead)', fontSize:20, color:'var(--accent)' }}>{h.score}</div>
                <div style={{ fontSize:9, color:'var(--text3)', letterSpacing:.5 }}>SCORE</div>
              </div>
            </div>
            <div style={{ fontSize:11, color:'var(--text2)', lineHeight:1.8 }}>{h.specs}</div>
            <div style={{ height:3, background:'var(--bg3)', borderRadius:2, marginTop:12, overflow:'hidden' }}>
              <div style={{ height:'100%', borderRadius:2, width:`${h.score}%`,
                background:'linear-gradient(90deg,var(--accent2),var(--accent))' }} />
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign:'center', padding:'48px 0', color:'var(--text3)', fontFamily:'var(--fhead)', fontSize:13 }}>
          No components match your search.
        </div>
      )}
    </div>
  );
}
