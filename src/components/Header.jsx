import { useState } from 'react';
import { s } from '../styles';

const pages = ['home','scan','dashboard','hardware','specs'];
const labels = { home:'Home', scan:'Scan & Repair', dashboard:'Dashboard', hardware:'Hardware DB', specs:'Spec Guide' };

export function Header({ current, navigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'14px 24px',
      borderBottom:'1px solid var(--border2)', background:'rgba(10,12,15,0.96)',
      position:'sticky', top:0, zIndex:100, backdropFilter:'blur(8px)', gap:12 }}>

      <button style={Object.assign({}, {background:'none',border:'none',padding:0,cursor:'pointer'})}
        onClick={() => navigate('home')}>
        <div style={{ fontFamily:'var(--fhead)', fontSize:16, color:'var(--accent)', letterSpacing:2 }}>SYSFORGE</div>
        <div style={{ fontFamily:'var(--fhead)', fontSize:10, color:'var(--text2)', letterSpacing:1, marginTop:1 }}>SYSTEM INTELLIGENCE</div>
      </button>

      <div style={{ display:'flex', gap:2, flexWrap:'wrap' }}>
        {pages.map(p => (
          <button key={p} onClick={() => navigate(p)}
            style={{ border:'none', padding:'7px 12px', borderRadius:6,
              fontFamily:'var(--fbody)', fontSize:13, cursor:'pointer', transition:'all .2s',
              color: current === p ? 'var(--accent)' : 'var(--text2)',
              background: current === p ? 'rgba(0,229,255,0.06)' : 'transparent' }}>
            {labels[p]}
          </button>
        ))}
      </div>

      <div style={{ display:'flex', gap:8, alignItems:'center', flexShrink:0 }}>
        <button style={{ background:'transparent', border:'1px solid var(--border)', color:'var(--text2)',
          fontFamily:'var(--fhead)', fontSize:11, padding:'5px 14px', borderRadius:100,
          letterSpacing:1, cursor:'pointer', transition:'all .2s' }}
          onClick={() => navigate('scan')}>
          Run Scan
        </button>
        <button style={{ border:'1px solid var(--accent)', color:'var(--bg)', background:'var(--accent)',
          fontFamily:'var(--fhead)', fontSize:11, padding:'5px 14px', borderRadius:100,
          letterSpacing:1, cursor:'pointer', fontWeight:700 }}
          onClick={() => window.open('https://github.com/aRCHITECT93/sysforge/releases/latest', '_blank')}>
          Get Script
        </button>
      </div>
    </nav>
  );
}
