import React, { useState } from 'react';
import { PDFViewer, PDFDownloadLink } from '@react-pdf/renderer';
import { X, Download, FileText, CheckCircle } from 'lucide-react';
import PdfDocument from './PdfDocument';

export default function PdfPreviewModal({ isOpen, onClose, projectData, results, snapshotImg, setProjectData }) {
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.8)',
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <div className="glass-card" style={{
        width: '100%',
        maxWidth: '1200px',
        height: '90vh',
        display: 'flex',
        flexDirection: 'column',
        padding: 0,
        overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{ 
          padding: '1rem 2rem', 
          borderBottom: '1px solid rgba(255,255,255,0.1)', 
          display: 'flex', 
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h2 style={{ margin: 0, fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FileText size={20} color="var(--primary)" /> Previsualización de Memoria (PDF Interactivo)
          </h2>
          <button className="btn" onClick={onClose} style={{ padding: '0.5rem', background: 'transparent' }}>
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
          
          {/* Editor Side */}
          <div style={{ width: '350px', padding: '2rem', borderRight: '1px solid rgba(255,255,255,0.1)', overflowY: 'auto' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '1.5rem', color: 'var(--text-muted)' }}>Datos Editables</h3>
            
            <div className="form-group">
              <label>Cliente</label>
              <input 
                type="text" 
                className="form-control" 
                value={projectData.client} 
                onChange={e => setProjectData({...projectData, client: e.target.value})}
              />
            </div>

            <div className="form-group">
              <label>Nombre del Proyecto</label>
              <input 
                type="text" 
                className="form-control" 
                value={projectData.name} 
                onChange={e => setProjectData({...projectData, name: e.target.value})}
              />
            </div>

            <div className="form-group">
              <label>Observaciones / Notas de Cotización</label>
              <textarea 
                className="form-control" 
                rows="6"
                placeholder="Ej. Este presupuesto incluye montaje y desmontaje. Precio no incluye IVA."
                value={notes}
                onChange={e => setNotes(e.target.value)}
              ></textarea>
            </div>

            <div style={{ marginTop: '3rem' }}>
              <PDFDownloadLink
                document={<PdfDocument projectData={projectData} results={results} snapshotImg={snapshotImg} notes={notes} />}
                fileName={`Proyecto_${projectData.name || 'SinNombre'}.pdf`}
                className="btn btn-primary"
                style={{ width: '100%', padding: '1rem', textDecoration: 'none', display: 'flex', justifyContent: 'center' }}
              >
                {({ blob, url, loading, error }) => (
                  loading ? 'Generando documento...' : <><Download size={18} style={{ marginRight: '8px' }}/> Descargar PDF Seguro</>
                )}
              </PDFDownloadLink>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <CheckCircle size={12} color="#00ff87" /> 
                Descarga renderizada nativamente. Cero fallos.
              </p>
            </div>
          </div>

          {/* PDF Viewer Side */}
          <div style={{ flex: 1, backgroundColor: '#333' }}>
            <PDFViewer width="100%" height="100%" style={{ border: 'none' }}>
              <PdfDocument projectData={projectData} results={results} snapshotImg={snapshotImg} notes={notes} />
            </PDFViewer>
          </div>

        </div>
      </div>
    </div>
  );
}
