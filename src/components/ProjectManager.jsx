import React from 'react';
import { FolderKanban, User, Building } from 'lucide-react';

export default function ProjectManager({ projectData, setProjectData }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProjectData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="glass-card" style={{ marginBottom: '1.5rem' }}>
      <h2 className="section-title">
        <FolderKanban size={24} /> Datos del Proyecto
      </h2>
      
      <div className="form-group">
        <label>Nombre del Proyecto</label>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FolderKanban size={18} style={{ color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            className="form-control" 
            name="name"
            placeholder="Ej. Escenario Principal Festival"
            value={projectData.name} 
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="form-group">
          <label>Cliente</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <User size={18} style={{ color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              className="form-control" 
              name="client"
              placeholder="Nombre del Cliente"
              value={projectData.client} 
              onChange={handleChange}
            />
          </div>
        </div>
        
        <div className="form-group">
          <label>Tipo de Instalación</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Building size={18} style={{ color: 'var(--text-muted)' }} />
            <select 
              className="form-control" 
              name="type"
              value={projectData.type} 
              onChange={handleChange}
            >
              <option value="Rental">Rental (Eventos)</option>
              <option value="Instalación Fija">Instalación Fija</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
