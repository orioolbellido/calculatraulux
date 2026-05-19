import React from 'react';
import { Page, Text, View, Document, StyleSheet, Image } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    backgroundColor: '#ffffff',
    padding: 30,
    fontFamily: 'Helvetica'
  },
  header: {
    backgroundColor: '#0f1115',
    padding: 20,
    marginBottom: 20,
    borderRadius: 4
  },
  titleBrand: {
    color: '#00f2fe',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5
  },
  titleDoc: {
    color: '#ffffff',
    fontSize: 14
  },
  section: {
    marginBottom: 20
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    borderBottom: '2px solid #00f2fe',
    paddingBottom: 5,
    marginBottom: 10
  },
  textRow: {
    flexDirection: 'row',
    marginBottom: 5
  },
  textLabel: {
    width: '40%',
    color: '#555555',
    fontSize: 11
  },
  textValue: {
    width: '60%',
    color: '#111111',
    fontSize: 11,
    fontWeight: 'bold'
  },
  imageContainer: {
    alignItems: 'center',
    marginVertical: 10,
    backgroundColor: '#0f1115',
    borderRadius: 4,
    padding: 5
  },
  image: {
    width: '100%',
    maxHeight: 250,
    objectFit: 'contain'
  },
  notesBox: {
    backgroundColor: '#f8f9fa',
    padding: 10,
    borderRadius: 4,
    border: '1px solid #eeeeee'
  },
  notesText: {
    fontSize: 10,
    color: '#444444'
  },
  table: {
    display: 'table',
    width: 'auto',
    borderStyle: 'solid',
    borderWidth: 1,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    borderColor: '#dddddd',
    marginBottom: 15
  },
  tableRow: {
    margin: 'auto',
    flexDirection: 'row'
  },
  tableColHeader: {
    width: '50%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderColor: '#dddddd',
    backgroundColor: '#f4f4f4'
  },
  tableCol: {
    width: '50%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderColor: '#dddddd'
  },
  tableCellHeader: {
    margin: 5,
    fontSize: 10,
    fontWeight: 'bold'
  },
  tableCell: {
    margin: 5,
    fontSize: 10
  },
  footer: {
    position: 'absolute',
    bottom: 20,
    left: 30,
    right: 30,
    textAlign: 'center',
    color: '#999999',
    fontSize: 9,
    borderTop: '1px solid #dddddd',
    paddingTop: 10
  }
});

const TableRow = ({ label, value }) => (
  <View style={styles.tableRow}>
    <View style={styles.tableColHeader}>
      <Text style={styles.tableCellHeader}>{label}</Text>
    </View>
    <View style={styles.tableCol}>
      <Text style={styles.tableCell}>{value}</Text>
    </View>
  </View>
);

export default function PdfDocument({ projectData, results, snapshotImg, notes }) {
  if (!results) return <Document><Page size="A4" style={styles.page}><Text>No data</Text></Page></Document>;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        
        {/* Header */}
        <View style={styles.header}>
          <Image 
            style={{ height: 30, width: 120, objectFit: 'contain', marginBottom: 5 }} 
            src="https://charmex.net/assets/logo_charmex-405d0dc1fc50b6582b68d19ca15a437c398ce6c8dd313b68418a227b5005c5c3.png" 
          />
          <Text style={styles.titleDoc}>Memoria Técnica de Proyecto LED</Text>
        </View>

        {/* Metadatos */}
        <View style={styles.section} wrap={false}>
          <Text style={styles.sectionTitle}>Datos del Proyecto</Text>
          <View style={styles.textRow}>
            <Text style={styles.textLabel}>Nombre del Proyecto:</Text>
            <Text style={styles.textValue}>{projectData.name || 'Sin nombre'}</Text>
          </View>
          <View style={styles.textRow}>
            <Text style={styles.textLabel}>Cliente:</Text>
            <Text style={styles.textValue}>{projectData.client || 'Sin especificar'}</Text>
          </View>
          <View style={styles.textRow}>
            <Text style={styles.textLabel}>Tipo de Instalación:</Text>
            <Text style={styles.textValue}>{projectData.type}</Text>
          </View>
          <View style={styles.textRow}>
            <Text style={styles.textLabel}>Fecha:</Text>
            <Text style={styles.textValue}>{new Date().toLocaleDateString()}</Text>
          </View>
        </View>

        {/* 3D Snapshot */}
        {snapshotImg && (
          <View style={styles.section} wrap={false}>
            <Text style={styles.sectionTitle}>Previsualización 3D</Text>
            <View style={styles.imageContainer}>
              <Image style={styles.image} src={snapshotImg} />
            </View>
          </View>
        )}

        {/* Especificaciones */}
        <View style={styles.section} wrap={false}>
          <Text style={styles.sectionTitle}>Mecánica y Visualización</Text>
          <View style={styles.table}>
            <TableRow label="Dimensiones Totales (Ancho x Alto)" value={`${results.dimensions.width_m}m x ${results.dimensions.height_m}m`} />
            <TableRow label="Resolución Total" value={`${results.resolution.width} x ${results.resolution.height} px`} />
            <TableRow label="Total Píxeles" value={`${results.resolution.total_pixels.toLocaleString()}`} />
            <TableRow label="Cantidad de Cabinets" value={`${results.dimensions.cabinets} uds`} />
            <TableRow label="Estructura Requerida" value={`${results.structure.quantity}x ${results.structure.type} (${results.structure.desc})`} />
            <TableRow label="Peso Estimado" value={`${results.dimensions.weight_kg} kg`} />
          </View>
        </View>

        <View style={styles.section} wrap={false}>
          <Text style={styles.sectionTitle}>Sistema de Alimentación Eléctrica</Text>
          <View style={styles.table}>
            <TableRow label="Potencia Máxima (Pico)" value={`${results.power.max_w} W (${results.power.amps_max}A)`} />
            <TableRow label="Potencia Media (Típica)" value={`${results.power.avg_w} W (${results.power.amps_avg}A)`} />
            <TableRow label="Líneas de 16A Recomendadas" value={`${results.power.lines_16a} líneas`} />
          </View>
        </View>

        <View style={styles.section} wrap={false}>
          <Text style={styles.sectionTitle}>Electrónica de Control</Text>
          <View style={styles.table}>
            <TableRow label="Puertos de Datos Requeridos" value={`${results.control.data_ports_main} puertos`} />
            {results.control.recommended_controllers.map((ctrl, i) => (
              <TableRow key={i} label={`Controladora #${i + 1}`} value={`${ctrl.quantity}x ${ctrl.name}`} />
            ))}
          </View>
        </View>

        {/* Notes */}
        {notes && (
          <View style={styles.section} wrap={false}>
            <Text style={styles.sectionTitle}>Observaciones / Notas Adicionales</Text>
            <View style={styles.notesBox}>
              <Text style={styles.notesText}>{notes}</Text>
            </View>
          </View>
        )}

        <Text style={styles.footer} fixed>
          Generado automáticamente por el Planificador 3D Traulux - Documento meramente informativo.
        </Text>
      </Page>
    </Document>
  );
}
