import { jsPDF } from 'jspdf';
import 'jspdf-autotable';

export const generatePDF = async (projectData, results, viewerElementId) => {
  try {
    const doc = new jsPDF('p', 'mm', 'a4');
    
    // Config
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    
    // 1. Header (Brand)
    doc.setFillColor(15, 17, 21); // Dark background
    doc.rect(0, 0, pageWidth, 40, 'F');
    
    doc.setTextColor(0, 242, 254); // Primary color
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('CHARMEX', margin, 20);
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(14);
    doc.text('Memoria Técnica de Proyecto LED', margin, 28);
    
    // 2. Project Meta
    doc.setTextColor(50, 50, 50);
    doc.setFontSize(16);
    doc.text('Datos del Proyecto', margin, 55);
    
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text(`Proyecto: ${projectData.name || 'Sin nombre'}`, margin, 65);
    doc.text(`Cliente: ${projectData.client || 'Sin especificar'}`, margin, 72);
    doc.text(`Tipo de Instalación: ${projectData.type}`, margin, 79);
    doc.text(`Fecha: ${new Date().toLocaleDateString()}`, margin, 86);

    let currentY = 100;

    // 3. Capture 3D Viewer
    if (viewerElementId) {
      const viewerElement = document.getElementById(viewerElementId);
      if (viewerElement) {
        doc.text('Previsualización 3D y Topología', margin, currentY);
        currentY += 5;
        
        try {
          const threeCanvas = viewerElement.querySelector('canvas');
          if (threeCanvas) {
            const imgData = threeCanvas.toDataURL('image/jpeg', 1.0);
            const imgWidth = pageWidth - (margin * 2);
            const imgHeight = (threeCanvas.height * imgWidth) / threeCanvas.width;
            
            doc.addImage(imgData, 'JPEG', margin, currentY, imgWidth, imgHeight);
            currentY += imgHeight + 15;
          }
        } catch (e) {
          console.warn('Could not capture 3D viewer', e);
        }
      }
    }

    // New Page if necessary
    if (currentY > 230) {
      doc.addPage();
      currentY = 20;
    }

    // 4. Tables for Results
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('Especificaciones Técnicas', margin, currentY);
    currentY += 10;

    // Mechanical Table
    doc.autoTable({
      startY: currentY,
      theme: 'grid',
      headStyles: { fillColor: [0, 242, 254], textColor: [0,0,0] },
      head: [['Mecánica', 'Valor']],
      body: [
        ['Dimensiones (Ancho x Alto)', `${results.dimensions.width_m}m x ${results.dimensions.height_m}m`],
        ['Resolución Total', `${results.resolution.width} x ${results.resolution.height} px`],
        ['Total Píxeles', `${results.resolution.total_pixels.toLocaleString()}`],
        ['Total Cabinets', `${results.dimensions.cabinets} uds`],
        ['Peso Estimado', `${results.dimensions.weight_kg} kg`]
      ],
    });

    currentY = doc.lastAutoTable.finalY + 10;

    // Electrical Table
    doc.autoTable({
      startY: currentY,
      theme: 'grid',
      headStyles: { fillColor: [255, 8, 68], textColor: [255,255,255] },
      head: [['Alimentación Eléctrica', 'Valor']],
      body: [
        ['Potencia Máxima (Pico)', `${results.power.max_w} W (${results.power.amps_max}A)`],
        ['Potencia Media (Típica)', `${results.power.avg_w} W (${results.power.amps_avg}A)`],
        ['Líneas de 16A Recomendadas', `${results.power.lines_16a}`]
      ],
    });

    currentY = doc.lastAutoTable.finalY + 10;

    // Control Table
    const controlBody = [
      ['Puertos de Datos Requeridos', `${results.control.data_ports_main} puertos`]
    ];

    results.control.recommended_controllers.forEach(ctrl => {
      controlBody.push(['Electrónica Recomendada', `${ctrl.quantity}x ${ctrl.name}`]);
    });

    doc.autoTable({
      startY: currentY,
      theme: 'grid',
      headStyles: { fillColor: [79, 172, 254], textColor: [0,0,0] },
      head: [['Sistema de Control', 'Valor']],
      body: controlBody,
    });

    // 5. Footer
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150);
      doc.text(
        `Memoria generada por Traulux LED Planner - Página ${i} de ${pageCount}`,
        margin,
        doc.internal.pageSize.getHeight() - 10
      );
    }

    // Save
    doc.save(`Proyecto_Traulux_${projectData.name.replace(/\s+/g, '_') || 'SinNombre'}.pdf`);
    return true;
  } catch (error) {
    console.error('Error generando PDF:', error);
    return false;
  }
};
