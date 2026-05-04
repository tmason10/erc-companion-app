import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Line, Text as SvgText, G, Rect, Circle } from 'react-native-svg';

export default function WaveDiagram() {
  // Generate sine wave path
  function sineWave(startX: number, y: number, wavelength: number, amplitude: number, cycles: number): string {
    let d = `M${startX},${y}`;
    const points = cycles * 40;
    for (let i = 0; i <= points; i++) {
      const x = startX + (i / points) * (wavelength * cycles);
      const yp = y - Math.sin((i / 40) * Math.PI * 2) * amplitude;
      d += ` L${x.toFixed(1)},${yp.toFixed(1)}`;
    }
    return d;
  }

  return (
    <View style={s.container}>
      <Text style={s.title}>Frequency vs. Wavelength</Text>

      <View style={s.svgWrap}>
        <Svg width={300} height={220} viewBox="0 0 300 220">
          {/* Low frequency wave (long wavelength) */}
          <SvgText x="10" y="55" fill="#60a5fa" fontSize={10} fontWeight="bold">Low freq</SvgText>
          <SvgText x="10" y="67" fill="#64748b" fontSize={8}>Long λ</SvgText>
          <Path d={sineWave(65, 60, 100, 25, 2)} fill="none" stroke="#60a5fa" strokeWidth={2} />

          {/* Wavelength bracket */}
          <Line x1="65" y1="90" x2="165" y2="90" stroke="#60a5fa" strokeWidth={1} strokeDasharray="3,2" />
          <SvgText x="115" y="103" textAnchor="middle" fill="#60a5fa" fontSize={9}>λ = long</SvgText>

          {/* High frequency wave (short wavelength) */}
          <SvgText x="10" y="155" fill="#f59e0b" fontSize={10} fontWeight="bold">High freq</SvgText>
          <SvgText x="10" y="167" fill="#64748b" fontSize={8}>Short λ</SvgText>
          <Path d={sineWave(65, 160, 50, 25, 4)} fill="none" stroke="#f59e0b" strokeWidth={2} />

          {/* Wavelength bracket */}
          <Line x1="65" y1="190" x2="115" y2="190" stroke="#f59e0b" strokeWidth={1} strokeDasharray="3,2" />
          <SvgText x="90" y="203" textAnchor="middle" fill="#f59e0b" fontSize={9}>λ = short</SvgText>
        </Svg>
      </View>

      <View style={s.formulaCard}>
        <Text style={s.formulaTitle}>THE FORMULA</Text>
        <Text style={s.formula}>λ (meters) = 300 ÷ freq (MHz)</Text>
      </View>

      <View style={s.examples}>
        <View style={s.exRow}>
          <Text style={s.exFreq}>146 MHz</Text>
          <Text style={s.exArrow}>→</Text>
          <Text style={s.exResult}>2.05m</Text>
          <Text style={s.exBand}>≈ "2 meter" band</Text>
        </View>
        <View style={s.exRow}>
          <Text style={s.exFreq}>440 MHz</Text>
          <Text style={s.exArrow}>→</Text>
          <Text style={s.exResult}>0.68m</Text>
          <Text style={s.exBand}>≈ "70 cm" band</Text>
        </View>
        <View style={s.exRow}>
          <Text style={s.exFreq}>28 MHz</Text>
          <Text style={s.exArrow}>→</Text>
          <Text style={s.exResult}>10.7m</Text>
          <Text style={s.exBand}>≈ "10 meter" band</Text>
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: { backgroundColor: '#0d1321', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#1e3a5f' },
  title: { fontSize: 16, fontWeight: '800', color: '#e2e8f0', textAlign: 'center', marginBottom: 4 },
  svgWrap: { alignItems: 'center' },
  formulaCard: { backgroundColor: 'rgba(245, 158, 11, 0.08)', borderRadius: 10, padding: 12, alignItems: 'center', borderWidth: 1, borderColor: 'rgba(245, 158, 11, 0.2)', marginBottom: 10 },
  formulaTitle: { fontSize: 10, fontWeight: '800', color: '#f59e0b', letterSpacing: 1.5, marginBottom: 4 },
  formula: { fontSize: 18, fontWeight: '700', color: '#fbbf24', fontFamily: 'Courier' },
  examples: { gap: 8 },
  exRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  exFreq: { fontSize: 13, fontWeight: '700', color: '#e2e8f0', fontFamily: 'Courier', width: 75 },
  exArrow: { fontSize: 13, color: '#64748b' },
  exResult: { fontSize: 13, fontWeight: '700', color: '#10b981', fontFamily: 'Courier', width: 55 },
  exBand: { fontSize: 12, color: '#64748b' },
});
