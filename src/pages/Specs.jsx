import { useState } from 'react';
import { SPEC_TIERS, REFS } from '../data';

const TIER_COLS = ['budget','mid','high','enthusiast'];
const TIER_LABELS = { budget:'Budget', mid:'Mid-Range', high:'High-End', enthusiast:'Enthusiast' };
const TIER_COLOR  = { budget:'var(--amber)', mid:'var(--accent)', high:'var(--accent3)', enthusiast:'var(--accent2)' };

export function Specs() {
  const [mode, setMode] = useState('gaming');

  return (
    <div style={{ padding:24, maxWidth:1100, margin:'0 auto', animation:'fadeIn .3s ease' }}>
      <style>{`@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}`}</style>

      <div style={{ marginBottom:28 }}>
        <div style={{ fontFamily:'var(--fhead)', fontSize:11, color:'var(--accent)', letterSpacing:2, marginBottom:8 }}>EVIDENCE-BASED</div>
        <div style={{ fontFamily:'var(--fhead)', fontSize:22, color:'var(--text)' }}>Recommended Spec Guide</div>
        <div style={{ fontSize:13, color:'var(--text2)', marginTop:6, lineHeight:1.6 }}>
          Build tiers validated against benchmarks from Intel, AMD, NVIDIA, Digital Foundry, and Puget Systems.
          All recommendations cite primary sources.
        </div>
      </div>

      {/* Mode switcher */}
      <div style={{ display:'flex', gap:8, marginBottom:24 }}>
        {['gaming','workstation'].map(m => (
          <button key={m} onClick={() => setMode(m)}
            style={{ background: mode===m ? 'rgba(0,229,255,.08)' : 'var(--bg2)',
              border: mode===m ? '1px solid var(--accent)' : '1px solid var(--border2)',
              borderRadius:8, padding:'8px 18px', fontSize:13, cursor:'pointer',
              color: mode===m ? 'var(--accent)' : 'var(--text2)',
              fontFamily:'var(--fhead)', letterSpacing:.5, transition:'all .2s', textTransform:'capitalize' }}>
            {m}
          </button>
        ))}
      </div>

      {/* Tier headers */}
      <div style={{ display:'grid', gridTemplateColumns:`180px repeat(${TIER_COLS.length},1fr)`,
        gap:1, background:'var(--border2)', borderRadius:'10px 10px 0 0', overflow:'hidden', marginBottom:1 }}>
        <div style={{ background:'var(--bg3)', padding:'12px 14px', fontFamily:'var(--fhead)',
          fontSize:11, color:'var(--text3)', letterSpacing:1 }}>COMPONENT</div>
        {TIER_COLS.map(t => (
          <div key={t} style={{ background:'var(--bg3)', padding:'12px 14px', fontFamily:'var(--fhead)',
            fontSize:11, color: TIER_COLOR[t], letterSpacing:1 }}>
            {TIER_LABELS[t]}
          </div>
        ))}
      </div>

      {/* Rows */}
      <div style={{ border:'1px solid var(--border2)', borderRadius:'0 0 10px 10px', overflow:'hidden' }}>
        {SPEC_TIERS[mode].map((row, i) => (
          <div key={i} style={{ display:'grid', gridTemplateColumns:`180px repeat(${TIER_COLS.length},1fr)`,
            gap:1, background:'var(--border2)',
            borderBottom: i < SPEC_TIERS[mode].length-1 ? '1px solid var(--border2)' : 'none' }}>
            <div style={{ background:'var(--bg2)', padding:'14px', fontSize:13, fontWeight:600, color:'var(--text)' }}>
              {row.component}
              {row.refs && (
                <div style={{ marginTop:4, display:'flex', flexWrap:'wrap', gap:4 }}>
                  {row.refs.map((r,j) => (
                    <span key={j} style={{ fontSize:9, fontFamily:'var(--fhead)', color:'var(--text3)',
                      background:'var(--bg3)', border:'1px solid var(--border2)',
                      borderRadius:4, padding:'1px 6px' }}>{r}</span>
                  ))}
                </div>
              )}
            </div>
            {TIER_COLS.map(t => (
              <div key={t} style={{ background:'var(--bg2)', padding:'14px', fontSize:12, color:'var(--text2)', lineHeight:1.5 }}>
                {row[t] || '—'}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* References */}
      <div style={{ marginTop:32 }}>
        <div style={{ fontFamily:'var(--fhead)', fontSize:12, color:'var(--text2)', letterSpacing:1,
          textTransform:'uppercase', marginBottom:16 }}>Key References</div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:10 }}>
          {REFS.map((ref, i) => (
            <a key={i} href={ref.url} target="_blank" rel="noopener noreferrer"
              style={{ padding:'14px 16px', background:'var(--bg2)', border:'1px solid var(--border2)',
                borderRadius:8, textDecoration:'none', display:'block', transition:'border-color .2s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor='var(--border)'}
              onMouseLeave={e => e.currentTarget.style.borderColor='var(--border2)'}>
              <div style={{ fontSize:12, fontWeight:600, color:'var(--text)', marginBottom:6 }}>{ref.title}</div>
              <div style={{ fontSize:11, color:'var(--text2)', lineHeight:1.65 }}>{ref.body}</div>
              <div style={{ fontSize:10, color:'var(--accent)', fontFamily:'var(--fhead)', marginTop:8, letterSpacing:.5 }}>
                VIEW SOURCE →
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
