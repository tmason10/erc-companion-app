import { View, Text, StyleSheet } from 'react-native';
import Svg, { Rect, Text as SvgText, G, Line, Defs, LinearGradient, Stop } from 'react-native-svg';

const BANDS = [
  { label: '160m', freq: '1.8', width: 12, color: '#7c3aed', access: 'G/E' },
  { label: '80m', freq: '3.5', width: 14, color: '#6366f1', access: 'G/E' },
  { label: '40m', freq: '7.0', width: 14, color: '#3b82f6', access: 'G/E' },
  { label: '20m', freq: '14.0', width: 14, color: '#0ea5e9', access: 'G/E' },
  { label: '15m', freq: '21.0', width: 14, color: '#14b8a6', access: 'G/E' },
  { label: '10m', freq: '28.0', width: 16, color: '#10b981', access: 'T/G/E' },
  { label: '6m', freq: '50', width: 18, color: '#f59e0b', access: 'T/G/E' },
  { label: '2m', freq: '144', width: 22, color: '#f59e0b', access: 'T/G/E' },
  { label: '70cm', freq: '420', width: 20, color: '#f59e0b', access: 'T/G/E' },
  { label: '23cm', freq: '1240', width: 16, color: '#f59e0b', access: 'T/G/E' },
];

export default function BandPlanDiagram() {
  const barHeight = 28;
  const startY = 30;
  const startX = 55;

  return (
    <View style={s.container}>
      <Text style={s.title}>Amateur Radio Band Plan</Text>
      <Text style={s.subtitle}>Technician Privileges Highlighted</Text>

      <View style={s.svgWrap}>
        <Svg width={310} height={340} viewBox="0 0 310 340">
          {/* HF label */}
          <SvgText x="25" y="20" fill="#64748b" fontSize={10} fontWeight="bold">HF</SvgText>
          <Line x1="45" y1="17" x2="290" y2="17" stroke="#1f2937" strokeWidth={0.5} />

          {BANDS.map((band, i) => {
            const y = startY + i * 30;
            const isTech = band.access.includes('T');
            const barWidth = band.width * 10;

            return (
              <G key={band.label}>
                {/* Band label */}
                <SvgText x="45" y={y + 18} textAnchor="end" fill={isTech ? '#e2e8f0' : '#64748b'} fontSize={11} fontWeight={isTech ? 'bold' : 'normal'}>
                  {band.label}
                </SvgText>

                {/* Bar */}
                <Rect
                  x={startX}
                  y={y + 4}
                  width={barWidth}
                  height={barHeight - 8}
                  rx={4}
                  fill={isTech ? band.color : band.color}
                  opacity={isTech ? 0.85 : 0.2}
                />

                {/* Frequency label */}
                <SvgText x={startX + 6} y={y + 18} fill={isTech ? '#fff' : '#64748b'} fontSize={9} fontWeight="bold">
                  {band.freq} MHz
                </SvgText>

                {/* Access badge */}
                <SvgText x={startX + barWidth + 8} y={y + 18} fill={isTech ? '#10b981' : '#4b5563'} fontSize={9} fontWeight="bold">
                  {band.access}
                </SvgText>

                {/* Star for tech bands */}
                {isTech && (
                  <SvgText x={startX + barWidth + 40} y={y + 18} fill="#f59e0b" fontSize={10}>★</SvgText>
                )}
              </G>
            );
          })}

          {/* VHF/UHF label */}
          <SvgText x="25" y={startY + 5 * 30 + 20} fill="#64748b" fontSize={10} fontWeight="bold">VHF</SvgText>
          <SvgText x="25" y={startY + 8 * 30 + 20} fill="#64748b" fontSize={10} fontWeight="bold">UHF</SvgText>
        </Svg>
      </View>

      <View style={s.legend}>
        <View style={s.legendRow}>
          <View style={[s.legendBox, { backgroundColor: '#f59e0b' }]} />
          <Text style={s.legendText}>★ Technician + General + Extra</Text>
        </View>
        <View style={s.legendRow}>
          <View style={[s.legendBox, { backgroundColor: '#3b82f6', opacity: 0.2 }]} />
          <Text style={s.legendText}>General + Extra only (upgrade needed)</Text>
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: { backgroundColor: '#0d1321', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#1e3a5f' },
  title: { fontSize: 16, fontWeight: '800', color: '#e2e8f0', textAlign: 'center' },
  subtitle: { fontSize: 12, color: '#64748b', textAlign: 'center', marginBottom: 4 },
  svgWrap: { alignItems: 'center' },
  legend: { gap: 6, marginTop: 4 },
  legendRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  legendBox: { width: 14, height: 14, borderRadius: 3 },
  legendText: { fontSize: 12, color: '#94a3b8' },
});
