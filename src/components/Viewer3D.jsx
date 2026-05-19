import React, { useMemo, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Line, Edges, Text } from '@react-three/drei';
import { Eye, Network } from 'lucide-react';

const MAX_PIXELS_PER_PORT = 650000;
const PORT_COLORS = ['#ff0844', '#00f2fe', '#4facfe', '#ffb199', '#00ff87', '#60efff', '#fdfc47', '#24fe41', '#f857a6', '#ff5858'];

function Cabinet({ position, size, showTopology }) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color="#1a1c23" opacity={showTopology ? 0.3 : 1} transparent={showTopology} />
      <Edges scale={1} threshold={15} color={showTopology ? "#333" : "#00f2fe"} />
    </mesh>
  );
}

function TopologyLines({ routingPath }) {
  if (!routingPath || routingPath.length === 0) return null;

  return (
    <group position={[0, 0, -0.06]}> {/* Slightly behind the cabinets */}
      {routingPath.map((portData, index) => {
        const points = portData.path.map(p => [p.x, p.y, p.z]);
        const color = PORT_COLORS[index % PORT_COLORS.length];
        
        return (
          <group key={index}>
            {points.length > 1 && (
              <Line 
                points={points}
                color={color}
                lineWidth={3}
                dashed={false}
              />
            )}
            {points.length > 0 && (
              <Text 
                position={points[0]} 
                color={color} 
                fontSize={0.2}
                anchorX="center" 
                anchorY="middle"
              >
                P{index + 1} In
              </Text>
            )}
          </group>
        );
      })}
    </group>
  );
}

export default function Viewer3D({ columns, rows, selectedProduct, topologyType = 'vertical', id }) {
  const [viewMode, setViewMode] = useState('front'); // 'front' | 'topology'

  // Build the grid and routing logic
  const { cabinets, routingPath, centerOffset } = useMemo(() => {
    if (!selectedProduct || columns < 1 || rows < 1) return { cabinets: [], routingPath: [], centerOffset: [0,0,0] };

    // Convert mm to meters for 3D scale to keep it manageable
    const w = selectedProduct.width_mm / 1000;
    const h = selectedProduct.height_mm / 1000;
    const d = 0.1; // 10cm depth roughly
    const pixelsPerCabinet = selectedProduct.resolution_w * selectedProduct.resolution_h;

    const totalWidth = columns * w;
    const totalHeight = rows * h;
    
    // Offset to center the model at [0,0,0]
    const offsetX = -totalWidth / 2 + w / 2;
    const offsetY = -totalHeight / 2 + h / 2;

    const cabList = [];
    const routePaths = [];
    let currentPortPath = [];
    let currentPortPixels = 0;
    
    if (topologyType === 'horizontal') {
      // Zig-Zag Horizontal starting bottom-left
      for (let r = 0; r < rows; r++) {
        const goRight = r % 2 === 0;
        for (let c = 0; c < columns; c++) {
          const actualCol = goRight ? c : (columns - 1 - c);
          const posX = offsetX + actualCol * w;
          const posY = offsetY + r * h;
          const posZ = 0;

          // Only push to cabinet list once
          cabList.push({
            position: [posX, posY, posZ],
            size: [w - 0.005, h - 0.005, d],
            col: actualCol,
            row: r
          });

          // Add to topology path
          if (currentPortPixels + pixelsPerCabinet > MAX_PIXELS_PER_PORT) {
            routePaths.push({ path: [...currentPortPath] });
            currentPortPath = [];
            currentPortPixels = 0;
          }

          currentPortPath.push({ x: posX, y: posY, z: posZ });
          currentPortPixels += pixelsPerCabinet;
        }
      }
    } else {
      // Zig-Zag Vertical starting bottom-left
      for (let c = 0; c < columns; c++) {
        const goUp = c % 2 === 0; 
        for (let r = 0; r < rows; r++) {
          const actualRow = goUp ? r : (rows - 1 - r);
          const posX = offsetX + c * w;
          const posY = offsetY + actualRow * h;
          const posZ = 0;

          cabList.push({
            position: [posX, posY, posZ],
            size: [w - 0.005, h - 0.005, d],
            col: c,
            row: actualRow
          });

          // Add to topology path
          if (currentPortPixels + pixelsPerCabinet > MAX_PIXELS_PER_PORT) {
            routePaths.push({ path: [...currentPortPath] });
            currentPortPath = [];
            currentPortPixels = 0;
          }

          currentPortPath.push({ x: posX, y: posY, z: posZ });
          currentPortPixels += pixelsPerCabinet;
        }
      }
    }
    
    if (currentPortPath.length > 0) {
      routePaths.push({ path: [...currentPortPath] });
    }

    return { 
      cabinets: cabList, 
      routingPath: routePaths,
      centerOffset: [0, 0, 0] 
    };
  }, [columns, rows, selectedProduct, topologyType]);

  if (!selectedProduct) {
    return (
      <div className="glass-card" style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: 'var(--text-muted)' }}>Selecciona un producto para visualizar en 3D.</p>
      </div>
    );
  }

  return (
    <div className="glass-card" style={{ position: 'relative', height: '500px', display: 'flex', flexDirection: 'column' }} id={id}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 className="section-title" style={{ margin: 0, border: 'none' }}>
          <Eye size={24} /> Visualizador 3D
        </h2>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            className={`btn ${viewMode === 'front' ? 'btn-primary' : ''}`}
            onClick={() => setViewMode('front')}
            style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', background: viewMode !== 'front' ? 'rgba(255,255,255,0.1)' : '' }}
          >
            <Eye size={16} /> Frontal
          </button>
          <button 
            className={`btn ${viewMode === 'topology' ? 'btn-primary' : ''}`}
            onClick={() => setViewMode('topology')}
            style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', background: viewMode !== 'topology' ? 'rgba(255,255,255,0.1)' : '' }}
          >
            <Network size={16} /> Topología Trasera
          </button>
        </div>
      </div>

      <div style={{ flex: 1, borderRadius: '8px', overflow: 'hidden', background: '#0a0b0e', position: 'relative' }}>
        <Canvas 
          gl={{ preserveDrawingBuffer: true }}
          camera={{ position: viewMode === 'front' ? [0, 0, Math.max(columns, rows)] : [0, 0, -Math.max(columns, rows)], fov: 50 }}
        >
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 10]} intensity={1} />
          <directionalLight position={[-10, -10, -10]} intensity={0.2} />
          
          <group>
            {cabinets.map((cab, i) => (
              <Cabinet key={i} position={cab.position} size={cab.size} showTopology={viewMode === 'topology'} />
            ))}
            
            {viewMode === 'topology' && (
              <TopologyLines routingPath={routingPath} />
            )}
          </group>

          <OrbitControls 
            enableDamping 
            dampingFactor={0.05} 
            makeDefault 
            target={[0, 0, 0]}
          />
        </Canvas>
        
        {viewMode === 'topology' && (
          <div style={{ position: 'absolute', bottom: '10px', left: '10px', background: 'rgba(0,0,0,0.7)', padding: '10px', borderRadius: '8px', fontSize: '0.8rem' }}>
            <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>Ruta de Datos (NovaLCT)</div>
            {routingPath.map((_, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <div style={{ width: '10px', height: '10px', background: PORT_COLORS[i % PORT_COLORS.length], borderRadius: '50%' }}></div>
                Puerto {i + 1}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
