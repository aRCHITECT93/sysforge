export const s = {
  // Nav
  nav: `display:flex;align-items:center;justify-content:space-between;padding:14px 24px;border-bottom:1px solid var(--border2);background:rgba(10,12,15,0.96);position:sticky;top:0;z-index:100;backdrop-filter:blur(8px)`,
  navLogo: `font-family:var(--fhead);font-size:16px;color:var(--accent);letter-spacing:2px;cursor:pointer;background:none;border:none;padding:0`,
  navLogoSub: `color:var(--text2);font-size:11px;display:block;letter-spacing:1px;margin-top:1px`,
  navLinks: `display:flex;gap:4px`,
  // Buttons
  btnPrimary: `background:var(--accent);color:var(--bg);border:none;padding:12px 28px;border-radius:8px;font-family:var(--fhead);font-size:13px;letter-spacing:1px;font-weight:700;transition:all .2s`,
  btnSecondary: `background:transparent;color:var(--accent);border:1px solid var(--border);padding:12px 28px;border-radius:8px;font-family:var(--fhead);font-size:13px;letter-spacing:1px;transition:all .2s`,
  pillOutline: `background:transparent;border:1px solid var(--border);color:var(--text2);font-family:var(--fhead);font-size:11px;padding:5px 14px;border-radius:100px;letter-spacing:1px;transition:all .2s`,
  pillSolid: `border:1px solid var(--accent);color:var(--bg);background:var(--accent);font-family:var(--fhead);font-size:11px;padding:5px 14px;border-radius:100px;letter-spacing:1px;font-weight:700`,
  // Layout
  page: `animation:fadeIn .3s ease`,
  card: `background:var(--bg2);border:1px solid var(--border2);border-radius:10px;padding:18px 20px;margin-bottom:12px`,
  cardTitle: `font-family:var(--fhead);font-size:12px;color:var(--text2);letter-spacing:1px;text-transform:uppercase;margin-bottom:14px;display:flex;align-items:center;justify-content:space-between`,
  // Badges
  badgeGreen: `display:inline-block;font-size:10px;font-family:var(--fhead);padding:3px 8px;border-radius:100px;letter-spacing:.5px;background:rgba(46,213,115,.12);color:var(--green);border:1px solid rgba(46,213,115,.2)`,
  badgeBlue: `display:inline-block;font-size:10px;font-family:var(--fhead);padding:3px 8px;border-radius:100px;letter-spacing:.5px;background:rgba(0,229,255,.1);color:var(--accent);border:1px solid var(--border)`,
  badgeAmber: `display:inline-block;font-size:10px;font-family:var(--fhead);padding:3px 8px;border-radius:100px;letter-spacing:.5px;background:rgba(255,165,2,.12);color:var(--amber);border:1px solid rgba(255,165,2,.2)`,
  badgeRed: `display:inline-block;font-size:10px;font-family:var(--fhead);padding:3px 8px;border-radius:100px;letter-spacing:.5px;background:rgba(255,71,87,.12);color:var(--red);border:1px solid rgba(255,71,87,.2)`,
};

export function getBadgeStyle(tier) {
  const map = { enthusiast:'badgeGreen', high:'badgeBlue', mid:'badgeBlue', budget:'badgeAmber', legacy:'badgeRed' };
  return s[map[tier] || 'badgeBlue'];
}
