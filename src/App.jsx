import { useState } from 'react';
import { Header }       from './components/Header';
import { DownloadModal } from './components/DownloadModal';
import { Home }         from './pages/Home';
import { Scan }         from './pages/Scan';
import { Dashboard }    from './pages/Dashboard';
import { HardwareDB }   from './pages/HardwareDB';
import { Specs }        from './pages/Specs';

export default function App() {
  const [page, setPage]           = useState('home');
  const [scanData, setScanData]   = useState(null);
  const [showDL, setShowDL]       = useState(false);

  function navigate(p) {
    setPage(p);
    window.scrollTo({ top:0, behavior:'smooth' });
  }

  return (
    <>
      <Header current={page} navigate={navigate} />

      {page === 'home'      && <Home      navigate={navigate} setShowDownload={setShowDL} />}
      {page === 'scan'      && <Scan      navigate={navigate} onData={d => { setScanData(d); }} />}
      {page === 'dashboard' && <Dashboard data={scanData}    navigate={navigate} />}
      {page === 'hardware'  && <HardwareDB />}
      {page === 'specs'     && <Specs />}

      {showDL && <DownloadModal onClose={() => setShowDL(false)} />}
    </>
  );
}
