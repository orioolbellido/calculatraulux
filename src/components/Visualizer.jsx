import React from 'react';

export default function Visualizer({ columns, rows, selectedProduct }) {
  if (!selectedProduct || columns < 1 || rows < 1) return null;

  // Prevent rendering massive grids that could freeze the browser
  const renderCols = Math.min(columns, 30);
  const renderRows = Math.min(rows, 30);
  const isTruncated = columns > 30 || rows > 30;

  // Calculate aspect ratio for the cabinets
  const aspect = selectedProduct.width_mm / selectedProduct.height_mm;
  
  // Base size for a cabinet in the visualizer
  const baseWidth = 30; 
  const cabinetStyle = {
    width: `${baseWidth}px`,
    height: `${baseWidth / aspect}px`,
  };

  return (
    <div className="glass-card" style={{ marginTop: '2rem' }}>
      <h3 className="section-title" style={{ fontSize: '1rem', borderBottom: 'none' }}>
        Previsualización de Estructura
      </h3>
      
      <div className="visualizer-container">
        <div 
          className="screen-grid"
          style={{
            gridTemplateColumns: `repeat(${renderCols}, ${baseWidth}px)`,
          }}
        >
          {Array.from({ length: renderRows * renderCols }).map((_, i) => (
            <div key={i} className="cabinet" style={cabinetStyle} title={`Cabinet ${i + 1}`} />
          ))}
        </div>
        
        {isTruncated && (
          <p style={{ marginTop: '1rem', color: 'var(--accent)', fontSize: '0.85rem' }}>
            * Visualización limitada a 30x30 cabinets por rendimiento. Total real: {columns}x{rows}.
          </p>
        )}
      </div>
    </div>
  );
}
