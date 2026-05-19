import React from 'react';
import { Ruler, Zap, MonitorPlay, Cable, Cpu } from 'lucide-react';

export default function ResultsDashboard({ results }) {
  if (!results) {
    return (
      <div className="glass-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', minHeight: '300px' }}>
        <p style={{ color: 'var(--text-muted)' }}>Seleccione un producto y dimensiones para ver los resultados.</p>
      </div>
    );
  }

  const { dimensions, resolution, power, control, structure } = results;

  return (
    <div className="animate-fade-in">
      <div className="glass-card" style={{ marginBottom: '1.5rem' }}>
        <h2 className="section-title"><Ruler size={24} /> Mecánica y Dimensiones</h2>
        <div className="dashboard-grid">
          <div className="metric-card">
            <div className="metric-title">Tamaño Total</div>
            <div className="metric-value">
              {dimensions.width_m} <span className="metric-unit">x</span> {dimensions.height_m} <span className="metric-unit">m</span>
            </div>
            <div className="metric-sub">{dimensions.cabinets} cabinets en total</div>
          </div>
          <div className="metric-card">
            <div className="metric-title">Peso Total</div>
            <div className="metric-value">
              {dimensions.weight_kg} <span className="metric-unit">kg</span>
            </div>
            <div className="metric-sub">Requiere estructura de soporte adecuada</div>
          </div>
          {structure && (
            <div className="metric-card" style={{ gridColumn: 'span 2' }}>
              <div className="metric-title">Estructura ({structure.type})</div>
              <div className="metric-value">
                {structure.quantity} <span className="metric-unit">uds</span>
              </div>
              <div className="metric-sub">{structure.desc}</div>
            </div>
          )}
        </div>
      </div>

      <div className="glass-card" style={{ marginBottom: '1.5rem' }}>
        <h2 className="section-title"><Zap size={24} /> Sistema de Alimentación</h2>
        <div className="dashboard-grid">
          <div className="metric-card warning">
            <div className="metric-title">Potencia Máxima</div>
            <div className="metric-value">
              {power.max_w} <span className="metric-unit">W</span>
            </div>
            <div className="metric-sub">{power.amps_max} A (a 230V)</div>
          </div>
          <div className="metric-card">
            <div className="metric-title">Potencia Media (Típica)</div>
            <div className="metric-value">
              {power.avg_w} <span className="metric-unit">W</span>
            </div>
            <div className="metric-sub">{power.amps_avg} A (a 230V)</div>
          </div>
          <div className="metric-card alert">
            <div className="metric-title">Líneas de 16A Recomendadas</div>
            <div className="metric-value">
              {power.lines_16a} <span className="metric-unit">líneas</span>
            </div>
            <div className="metric-sub">Mínimo necesario para pico máximo</div>
          </div>
        </div>
      </div>

      <div className="glass-card">
        <h2 className="section-title"><MonitorPlay size={24} /> Sistema de Control y Red</h2>
        <div className="dashboard-grid">
          <div className="metric-card">
            <div className="metric-title">Resolución Total</div>
            <div className="metric-value">
              {resolution.width} <span className="metric-unit">x</span> {resolution.height} <span className="metric-unit">px</span>
            </div>
            <div className="metric-sub">{resolution.total_pixels.toLocaleString()} píxeles</div>
          </div>
          <div className="metric-card">
            <div className="metric-title"><Cable size={16} /> Puertos de Datos (RJ45)</div>
            <div className="metric-value">
              {control.data_ports_main} <span className="metric-unit">puertos</span>
            </div>
            <div className="metric-sub">+{control.data_ports_backup} puertos si requiere backup 1:1</div>
          </div>
        </div>

        {control.recommended_controllers.length > 0 && (
          <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <Cpu size={18} style={{ color: 'var(--primary)' }} /> Electrónica Novastar Recomendada
            </h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {control.recommended_controllers.map((ctrl, idx) => (
                <li key={idx} style={{ padding: '0.5rem 0', display: 'flex', justifyContent: 'space-between', borderBottom: idx !== control.recommended_controllers.length -1 ? '1px solid rgba(255,255,255,0.1)' : 'none' }}>
                  <span>{ctrl.quantity}x <strong>{ctrl.name}</strong></span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>({ctrl.ports} puertos c/u) - {ctrl.type}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
