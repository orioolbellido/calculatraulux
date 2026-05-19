import controllersDB from '../data/controllers_db.json';

// Standard 1G port pixel capacity (Novastar usually recommends max 650,000 pixels per port)
const MAX_PIXELS_PER_PORT = 650000;
// Standard power line capacity in watts (16A at 230V ~ 3680W, but usually we leave a 20% margin, so 3000W)
const POWER_LINE_CAPACITY = 3000; 

export function calculateScreen(cabinet, columns, rows, mountType = 'volado') {
  if (!cabinet || !columns || !rows) return null;

  // Mechanical
  const totalWidthMm = cabinet.width_mm * columns;
  const totalHeightMm = cabinet.height_mm * rows;
  const totalWeight = cabinet.weight_kg * columns * rows;
  const totalCabinets = columns * rows;
  
  // Structures
  let structureNeeded = {};
  if (mountType === 'volado') {
    structureNeeded = {
      type: 'Bumpers de Cuelgue',
      quantity: columns,
      desc: '1 Bumper de vuelo por cada columna'
    };
  } else {
    structureNeeded = {
      type: 'Backframes Fijos',
      quantity: totalCabinets,
      desc: '1 Backframe estructural por cabinet'
    };
  }

  // Visual
  const resolutionWidth = cabinet.resolution_w * columns;
  const resolutionHeight = cabinet.resolution_h * rows;
  const totalPixels = resolutionWidth * resolutionHeight;

  // Electrical
  const totalPowerMax = cabinet.power_max_w * totalCabinets;
  const totalPowerAvg = cabinet.power_avg_w * totalCabinets;
  const requiredPowerLines16A = Math.ceil(totalPowerMax / POWER_LINE_CAPACITY);
  const ampsMax = (totalPowerMax / 230).toFixed(1);
  const ampsAvg = (totalPowerAvg / 230).toFixed(1);

  // Control & Data
  const requiredDataPorts = Math.ceil(totalPixels / MAX_PIXELS_PER_PORT);
  
  // Recommend Controllers
  let recommendedControllers = [];
  let portsLeftToCover = requiredDataPorts;

  // Sort controllers by ports descending
  const sortedControllers = [...controllersDB].sort((a, b) => b.ports - a.ports);
  
  if (portsLeftToCover > 0) {
      // Find the most suitable single controller if possible
      const suitableController = [...sortedControllers].reverse().find(c => c.ports >= portsLeftToCover);
      
      if (suitableController) {
          recommendedControllers.push({ ...suitableController, quantity: 1 });
      } else {
          // If we need more ports than the largest controller has, combine them
          const largestController = sortedControllers[0];
          const qty = Math.ceil(portsLeftToCover / largestController.ports);
          recommendedControllers.push({ ...largestController, quantity: qty });
      }
  }

  return {
    dimensions: {
      width_m: (totalWidthMm / 1000).toFixed(2),
      height_m: (totalHeightMm / 1000).toFixed(2),
      cabinets: totalCabinets,
      weight_kg: totalWeight.toFixed(1)
    },
    structure: structureNeeded,
    resolution: {
      width: resolutionWidth,
      height: resolutionHeight,
      total_pixels: totalPixels
    },
    power: {
      max_w: totalPowerMax,
      avg_w: totalPowerAvg,
      amps_max: ampsMax,
      amps_avg: ampsAvg,
      lines_16a: requiredPowerLines16A
    },
    control: {
      data_ports_main: requiredDataPorts,
      data_ports_backup: requiredDataPorts, // Assuming 1:1 backup
      recommended_controllers: recommendedControllers
    }
  };
}
