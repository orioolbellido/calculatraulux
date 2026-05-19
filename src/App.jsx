import React, { useState, useEffect } from 'react';
import ProjectManager from './components/ProjectManager';
import ScreenConfigurator from './components/ScreenConfigurator';
import ResultsDashboard from './components/ResultsDashboard';
import Viewer3D from './components/Viewer3D';
import PdfPreviewModal from './components/PdfPreviewModal';
import { calculateScreen } from './utils/calculator';
import { Eye } from 'lucide-react';

function App() {
  const [projectData, setProjectData] = useState({
    name: '',
    client: '',
    type: 'Rental'
  });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [columns, setColumns] = useState(4);
  const [rows, setRows] = useState(3);
  const [topology, setTopology] = useState('vertical'); // 'vertical' | 'horizontal'
  const [mountType, setMountType] = useState('volado'); // 'volado' | 'pared'
  const [results, setResults] = useState(null);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [snapshotImg, setSnapshotImg] = useState(null);

  useEffect(() => {
    if (selectedProduct && columns > 0 && rows > 0) {
      const calcResults = calculateScreen(selectedProduct, columns, rows, mountType);
      setResults(calcResults);
    } else {
      setResults(null);
    }
  }, [selectedProduct, columns, rows, mountType]);

  const handleOpenPdfPreview = () => {
    if (!results || !selectedProduct) return;
    
    // Safely capture 3D Canvas
    try {
      const viewerElement = document.getElementById('viewer-3d-container');
      if (viewerElement) {
        const threeCanvas = viewerElement.querySelector('canvas');
        if (threeCanvas) {
          setSnapshotImg(threeCanvas.toDataURL('image/jpeg', 1.0));
        }
      }
    } catch (e) {
      console.warn("Could not capture 3D viewer. PDF will generate without it.", e);
      setSnapshotImg(null);
    }

    setIsPdfModalOpen(true);
  };

  return (
    <div className="app-container">
      <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
        <img 
          src="https://charmex.net/assets/logo_charmex-405d0dc1fc50b6582b68d19ca15a437c398ce6c8dd313b68418a227b5005c5c3.png" 
          alt="Charmex Logo" 
          style={{ height: '40px', objectFit: 'contain' }}
        />
        <p style={{ margin: 0, fontWeight: 500, color: 'var(--primary)' }}>Sistema Profesional de Diseño y Presupuestación LED</p>
      </header>

      <main className="main-layout" style={{ gridTemplateColumns: '350px 1fr 400px' }}>
        {/* Left Column: Inputs */}
        <aside>
          <ProjectManager projectData={projectData} setProjectData={setProjectData} />
          <ScreenConfigurator 
            selectedProduct={selectedProduct}
            setSelectedProduct={setSelectedProduct}
            columns={columns}
            setColumns={setColumns}
            rows={rows}
            setRows={setRows}
            topology={topology}
            setTopology={setTopology}
            mountType={mountType}
            setMountType={setMountType}
          />
        </aside>
        
        {/* Center Column: 3D Viewer */}
        <section style={{ display: 'flex', flexDirection: 'column' }}>
          <Viewer3D 
            columns={columns} 
            rows={rows} 
            selectedProduct={selectedProduct}
            topologyType={topology}
            id="viewer-3d-container"
          />
        </section>

        {/* Right Column: Results & Export */}
        <aside>
          <ResultsDashboard results={results} />
          
          <div style={{ marginTop: '2rem' }}>
            <button 
              className="btn btn-primary" 
              style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}
              onClick={handleOpenPdfPreview}
              disabled={!results}
            >
              <Eye size={20} style={{ marginRight: '8px' }} /> 
              Previsualizar y Exportar Memoria PDF
            </button>
            <p style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Abre el visor interactivo para añadir notas y descargar el dossier A4.
            </p>
          </div>
        </aside>
      </main>

      <PdfPreviewModal 
        isOpen={isPdfModalOpen} 
        onClose={() => setIsPdfModalOpen(false)} 
        projectData={projectData} 
        setProjectData={setProjectData}
        results={results} 
        snapshotImg={snapshotImg}
      />
    </div>
  );
}

export default App;
