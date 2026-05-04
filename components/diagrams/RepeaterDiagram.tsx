import { View, Text, StyleSheet } from 'react-native';
import Svg, { Rect, Line, Polygon, Text as SvgText, G, Circle, Path, Defs, LinearGradient, Stop } from 'react-native-svg';

export default function RepeaterDiagram() {
  return (
    <View style={s.container}>
      <Text style={s.title}>How a Repeater Works</Text>
      <View style={s.svgWrap}>
        <Svg width={300} height={260} viewBox="0 0 300 260">
          <Defs>
            <LinearGradient id="towerGrad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#60a5fa" stopOpacity="0.4" />
              <Stop offset="1" stopColor="#60a5fa" stopOpacity="0.1" />
            </LinearGradient>
          </Defs>

          {/* Tower/Mountain */}
          <Polygon points="150,15 110,95 190,95" fill="url(#towerGrad)" stroke="#60a5fa" strokeWidth={1.5} />
          {/* Antenna on tower */}
          <Line x1="150" y1="15" x2="150" y2="5" stroke="#e2e8f0" strokeWidth={2} />
          <Circle cx={150} cy={4} r={3} fill="#f59e0b" />
          {/* Tower label */}
          <SvgText x="150" y="75" textAnchor="middle" fill="#60a5fa" fontSize={11} fontWeight="bold">REPEATER</SvgText>
          <SvgText x="150" y="88" textAnchor="middle" fill="#64748b" fontSize={9}>Hilltop / Tower</SvgText>

          {/* Left radio (You) */}
          <Rect x={15} y={170} width={70} height={45} rx={8} fill="#1e3a5f" stroke="#2d5a8e" strokeWidth={1.5} />
          <SvgText x="50" y="198" textAnchor="middle" fill="#e2e8f0" fontSize={11} fontWeight="bold">YOUR</SvgText>
          <SvgText x="50" y="210" textAnchor="middle" fill="#e2e8f0" fontSize={11} fontWeight="bold">RADIO</SvgText>
          {/* Antenna */}
          <Line x1="50" y1="170" x2="50" y2="155" stroke="#94a3b8" strokeWidth={1.5} />

          {/* Right radio (Other station) */}
          <Rect x={215} y={170} width={70} height={45} rx={8} fill="#1e3a5f" stroke="#2d5a8e" strokeWidth={1.5} />
          <SvgText x="250" y="198" textAnchor="middle" fill="#e2e8f0" fontSize={11} fontWeight="bold">OTHER</SvgText>
          <SvgText x="250" y="210" textAnchor="middle" fill="#e2e8f0" fontSize={11} fontWeight="bold">STATION</SvgText>
          <Line x1="250" y1="170" x2="250" y2="155" stroke="#94a3b8" strokeWidth={1.5} />

          {/* Upload arrow (You → Repeater) */}
          <Line x1="60" y1="155" x2="130" y2="90" stroke="#10b981" strokeWidth={2} strokeDasharray="6,3" />
          <SvgText x="78" y="115" fill="#10b981" fontSize={9} fontWeight="bold" transform="rotate(-35, 78, 115)">INPUT</SvgText>

          {/* Download arrow (Repeater → Other) */}
          <Line x1="170" y1="90" x2="240" y2="155" stroke="#f59e0b" strokeWidth={2} strokeDasharray="6,3" />
          <SvgText x="218" y="115" fill="#f59e0b" fontSize={9} fontWeight="bold" transform="rotate(35, 218, 115)">OUTPUT</SvgText>

          {/* Arrowheads */}
          <Polygon points="128,88 120,98 130,96" fill="#10b981" />
          <Polygon points="238,153 240,143 230,149" fill="#f59e0b" />

          {/* Range indicator */}
          <SvgText x="150" y="245" textAnchor="middle" fill="#94a3b8" fontSize={10}>Range: 5 mi handheld → 50+ mi with repeater</SvgText>
        </Svg>
      </View>

      <View style={s.freqBox}>
        <Text style={s.freqTitle}>2m Repeater Example</Text>
        <View style={s.freqRow}>
          <View style={[s.freqDot, { backgroundColor: '#10b981' }]} />
          <Text style={s.freqLabel}>You transmit (input):</Text>
          <Text style={s.freqValue}>146.400 MHz</Text>
        </View>
        <View style={s.freqRow}>
          <View style={[s.freqDot, { backgroundColor: '#f59e0b' }]} />
          <Text style={s.freqLabel}>Repeater sends (output):</Text>
          <Text style={s.freqValue}>147.000 MHz</Text>
        </View>
        <View style={s.freqRow}>
          <View style={[s.freqDot, { backgroundColor: '#60a5fa' }]} />
          <Text style={s.freqLabel}>Standard offset:</Text>
          <Text style={s.freqValue}>±600 kHz</Text>
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: { backgroundColor: '#0d1321', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#1e3a5f' },
  title: { fontSize: 16, fontWeight: '800', color: '#e2e8f0', textAlign: 'center', marginBottom: 4 },
  svgWrap: { alignItems: 'center' },
  freqBox: { backgroundColor: 'rgba(45, 90, 142, 0.15)', borderRadius: 12, padding: 14, gap: 8, borderWidth: 1, borderColor: 'rgba(45, 90, 142, 0.3)' },
  freqTitle: { fontSize: 13, fontWeight: '800', color: '#60a5fa', letterSpacing: 0.5, marginBottom: 2 },
  freqRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  freqDot: { width: 6, height: 6, borderRadius: 3 },
  freqLabel: { fontSize: 12, color: '#94a3b8', flex: 1 },
  freqValue: { fontSize: 13, fontWeight: '700', color: '#e2e8f0', fontFamily: 'Courier' },
});
