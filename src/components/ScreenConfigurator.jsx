import React, { useState, useEffect } from 'react';
import { Settings, Maximize, Layers } from 'lucide-react';
import trauluxDB from '../data/traulux_db.json';

export default function ScreenConfigurator({ 
  selectedProduct, 
  setSelectedProduct, 
  columns, 
  setColumns, 
  rows,
  setRows,
  topology,
  setTopology,
  mountType,
  setMountType
}) {
  const [widthMeters, setWidthMeters] = useState(0);
  const [heightMeters, setHeightMeters] = useState(0);

  // Sync initial and on-product change
  useEffect(() => {
    if (selectedProduct) {
      setWidthMeters(Number(((selectedProduct.width_mm * columns) / 1000).toFixed(2)));
      setHeightMeters(Number(((selectedProduct.height_mm * rows) / 1000).toFixed(2)));
    }
  }, [selectedProduct, columns, rows]);

  const handleColumnsChange = (val) => {
    const cols = Math.max(1, parseInt(val) || 1);
    setColumns(cols);
  };

  const handleRowsChange = (val) => {
    const rs = Math.max(1, parseInt(val) || 1);
    setRows(rs);
  };

  const handleWidthChange = (val) => {
    const meters = parseFloat(val) || 0;
    setWidthMeters(meters);
    if (selectedProduct && meters > 0) {
      const cabinetWidthM = selectedProduct.width_mm / 1000;
      const calculatedCols = Math.max(1, Math.round(meters / cabinetWidthM));
      setColumns(calculatedCols);
    }
  };

  const handleHeightChange = (val) => {
    const meters = parseFloat(val) || 0;
    setHeightMeters(meters);
    if (selectedProduct && meters > 0) {
      const cabinetHeightM = selectedProduct.height_mm / 1000;
      const calculatedRows = Math.max(1, Math.round(meters / cabinetHeightM));
      setRows(calculatedRows);
    }
  };

  return (
    <div className="glass-card">
      <h2 className="section-title">
        <Settings size={24} /> Configuración de Pantalla
      </h2>
      
      <div className="form-group">
        <label>Producto Traulux</label>
        <select 
          className="form-control" 
          value={selectedProduct?.id || ''} 
          onChange={(e) => {
            const prod = trauluxDB.find(p => p.id === e.target.value);
            setSelectedProduct(prod);
          }}
        >
          <option value="" disabled>Seleccione un modelo...</option>
          {trauluxDB.map(product => (
            <option key={product.id} value={product.id}>
              {product.name}
            </option>
          ))}
        </select>
      </div>

      <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label>Ancho (m)</label>
          <input 
            type="number" 
            step="0.1"
            className="form-control" 
            min="0.1" 
            value={widthMeters || ''} 
            onChange={(e) => handleWidthChange(e.target.value)}
            disabled={!selectedProduct}
            placeholder={!selectedProduct ? 'Seleccione producto' : ''}
          />
        </div>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label>Columnas (Cab)</label>
          <input 
            type="number" 
            className="form-control" 
            min="1" 
            max="100" 
            value={columns} 
            onChange={(e) => handleColumnsChange(e.target.value)}
            disabled={!selectedProduct}
          />
        </div>
      </div>

      <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label>Alto (m)</label>
          <input 
            type="number" 
            step="0.1"
            className="form-control" 
            min="0.1" 
            value={heightMeters || ''} 
            onChange={(e) => handleHeightChange(e.target.value)}
            disabled={!selectedProduct}
            placeholder={!selectedProduct ? 'Seleccione producto' : ''}
          />
        </div>
        
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label>Filas (Cab)</label>
          <input 
            type="number" 
            className="form-control" 
            min="1" 
            max="100" 
            value={rows} 
            onChange={(e) => handleRowsChange(e.target.value)}
            disabled={!selectedProduct}
          />
        </div>
      </div>

      <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label>Montaje Estructural</label>
          <select 
            className="form-control" 
            value={mountType} 
            onChange={(e) => setMountType(e.target.value)}
          >
            <option value="volado">Volado (Bumpers)</option>
            <option value="pared">Fijo a Pared (Backframes)</option>
          </select>
        </div>
        
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label>Topología (NovaStar)</label>
          <select 
            className="form-control" 
            value={topology} 
            onChange={(e) => setTopology(e.target.value)}
          >
            <option value="vertical">Zig-Zag Vertical</option>
            <option value="horizontal">Zig-Zag Horizontal</option>
          </select>
        </div>
      </div>

      {selectedProduct && (
        <div className="metric-card" style={{ marginTop: '1.5rem', background: 'rgba(0, 242, 254, 0.05)' }}>
          <div className="metric-title">Especificaciones del Cabinet</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
            <span>Pitch: {selectedProduct.pitch}mm</span>
            <span>Dim: {selectedProduct.width_mm}x{selectedProduct.height_mm}mm</span>
            <span>{selectedProduct.environment}</span>
          </div>
        </div>
      )}
    </div>
  );
}
