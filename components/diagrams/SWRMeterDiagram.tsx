import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Text as SvgText, G, Rect, Path, Circle } from 'react-native-svg';

export default function SWRMeterDiagram() {
  return (
    <View style={s.container}>
      <Text style={s.title}>SWR — Standing Wave Ratio</Text>
      <Text style={s.subtitle}>Measures how well your antenna matches your radio</Text>

      <View style={s.svgWrap}>
        <Svg width={290} height={160} viewBox="0 0 290 160">
          {/* Meter arc background */}
          <Path d="M30,130 Q30,30 145,30 Q260,30 260,130" fill="none" stroke="#1f2937" strokeWidth={20} strokeLinecap="round" />

          {/* Good zone (1:1 to 2:1) - green */}
          <Path d="M30,130 Q30,55 90,35" fill="none" stroke="#10b981" strokeWidth={20} strokeLinecap="round" />

          {/* OK zone (2:1 to 3:1) - yellow */}
          <Path d="M90,35 Q130,28 160,30" fill="none" stroke="#f59e0b" strokeWidth={20} strokeLinecap="round" />

          {/* Bad zone (3:1+) - red */}
          <Path d="M160,30 Q220,35 260,130" fill="none" stroke="#ef4444" strokeWidth={20} strokeLinecap="round" />

          {/* Scale labels */}
          <SvgText x="35" y="148" fill="#10b981" fontSize={12} fontWeight="bold">1:1</SvgText>
          <SvgText x="90" y="25" fill="#10b981" fontSize={11} fontWeight="bold">1.5:1</SvgText>
          <SvgText x="140" y="18" fill="#f59e0b" fontSize={11} fontWeight="bold">2:1</SvgText>
          <SvgText x="195" y="25" fill="#ef4444" fontSize={11} fontWeight="bold">3:1</SvgText>
          <SvgText x="248" y="148" fill="#ef4444" fontSize={12} fontWeight="bold">∞</SvgText>

          {/* Needle pointing to ~1.5 (good) */}
          <Line x1="145" y1="130" x2="80" y2="50" stroke="#e2e8f0" strokeWidth={2} />
          <Circle cx={145} cy={130} r={6} fill="#1e3a5f" stroke="#e2e8f0" strokeWidth={1.5} />
        </Svg>
      </View>

      <View style={s.zones}>
        <View style={s.zoneRow}>
          <View style={[s.zoneDot, { backgroundColor: '#10b981' }]} />
          <Text style={s.zoneLabel}>1:1 – 2:1</Text>
          <Text style={s.zoneDesc}>Excellent match, safe to transmit</Text>
        </View>
        <View style={s.zoneRow}>
          <View style={[s.zoneDot, { backgroundColor: '#f59e0b' }]} />
          <Text style={s.zoneLabel}>2:1 – 3:1</Text>
          <Text style={s.zoneDesc}>Acceptable, some reflected power</Text>
        </View>
        <View style={s.zoneRow}>
          <View style={[s.zoneDot, { backgroundColor: '#ef4444' }]} />
          <Text style={s.zoneLabel}>3:1+</Text>
          <Text style={s.zoneDesc}>Danger — can damage your radio</Text>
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
  zones: { gap: 8, marginTop: 4 },
  zoneRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  zoneDot: { width: 8, height: 8, borderRadius: 4 },
  zoneLabel: { fontSize: 13, fontWeight: '700', color: '#e2e8f0', width: 65 },
  zoneDesc: { fontSize: 12, color: '#94a3b8', flex: 1 },
});
