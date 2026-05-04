import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, Line, Polygon, Text as SvgText, G, Rect, Defs, LinearGradient, Stop } from 'react-native-svg';

export default function OhmsLawDiagram() {
  return (
    <View style={s.container}>
      <Text style={s.title}>Ohm's Law Triangle</Text>
      <View style={s.svgWrap}>
        <Svg width={280} height={220} viewBox="0 0 280 220">
          <Defs>
            <LinearGradient id="triGrad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#2d5a8e" stopOpacity="0.3" />
              <Stop offset="1" stopColor="#2d5a8e" stopOpacity="0.05" />
            </LinearGradient>
          </Defs>

          {/* Triangle */}
          <Polygon
            points="140,20 30,190 250,190"
            fill="url(#triGrad)"
            stroke="#2d5a8e"
            strokeWidth={2}
          />

          {/* Horizontal divider */}
          <Line x1="85" y1="120" x2="195" y2="120" stroke="#374151" strokeWidth={1.5} strokeDasharray="4,3" />

          {/* E (Voltage) at top */}
          <SvgText x="140" y="90" textAnchor="middle" fill="#f59e0b" fontSize={32} fontWeight="bold">E</SvgText>
          <SvgText x="140" y="108" textAnchor="middle" fill="#94a3b8" fontSize={11}>Volts</SvgText>

          {/* I (Current) bottom-left */}
          <SvgText x="100" y="165" textAnchor="middle" fill="#10b981" fontSize={32} fontWeight="bold">I</SvgText>
          <SvgText x="100" y="183" textAnchor="middle" fill="#94a3b8" fontSize={11}>Amps</SvgText>

          {/* Multiply symbol */}
          <SvgText x="140" y="170" textAnchor="middle" fill="#64748b" fontSize={22}>×</SvgText>

          {/* R (Resistance) bottom-right */}
          <SvgText x="180" y="165" textAnchor="middle" fill="#60a5fa" fontSize={32} fontWeight="bold">R</SvgText>
          <SvgText x="180" y="183" textAnchor="middle" fill="#94a3b8" fontSize={11}>Ohms</SvgText>
        </Svg>
      </View>

      <View style={s.formulas}>
        <View style={s.formulaRow}>
          <View style={[s.formulaDot, { backgroundColor: '#f59e0b' }]} />
          <Text style={s.formulaText}>E = I × R</Text>
          <Text style={s.formulaDesc}>Find voltage</Text>
        </View>
        <View style={s.formulaRow}>
          <View style={[s.formulaDot, { backgroundColor: '#10b981' }]} />
          <Text style={s.formulaText}>I = E ÷ R</Text>
          <Text style={s.formulaDesc}>Find current</Text>
        </View>
        <View style={s.formulaRow}>
          <View style={[s.formulaDot, { backgroundColor: '#60a5fa' }]} />
          <Text style={s.formulaText}>R = E ÷ I</Text>
          <Text style={s.formulaDesc}>Find resistance</Text>
        </View>
      </View>

      <View style={s.example}>
        <Text style={s.exampleLabel}>EXAMPLE</Text>
        <Text style={s.exampleText}>12V battery ÷ 4Ω load = 3A current</Text>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: { backgroundColor: '#0d1321', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#1e3a5f' },
  title: { fontSize: 16, fontWeight: '800', color: '#e2e8f0', textAlign: 'center', marginBottom: 8 },
  svgWrap: { alignItems: 'center', marginVertical: 4 },
  formulas: { gap: 8, marginTop: 8 },
  formulaRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  formulaDot: { width: 8, height: 8, borderRadius: 4 },
  formulaText: { fontSize: 16, fontWeight: '700', color: '#e2e8f0', fontFamily: 'Courier', width: 100 },
  formulaDesc: { fontSize: 13, color: '#64748b' },
  example: { marginTop: 12, backgroundColor: 'rgba(245, 158, 11, 0.08)', borderRadius: 10, padding: 12, borderWidth: 1, borderColor: 'rgba(245, 158, 11, 0.2)' },
  exampleLabel: { fontSize: 10, fontWeight: '800', color: '#f59e0b', letterSpacing: 1.5, marginBottom: 4 },
  exampleText: { fontSize: 14, color: '#fbbf24', fontWeight: '600' },
});
