import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Circle, Rect, Text as SvgText, G, Path, Ellipse, Polygon } from 'react-native-svg';

export default function AntennaTypesDiagram() {
  return (
    <View style={s.container}>
      <Text style={s.title}>Antenna Types Compared</Text>

      <View style={s.svgWrap}>
        <Svg width={310} height={280} viewBox="0 0 310 280">
          {/* === VERTICAL (Quarter-wave) === */}
          <G>
            {/* Ground plane radials */}
            <Line x1="55" y1="180" x2="20" y2="200" stroke="#374151" strokeWidth={1.5} />
            <Line x1="55" y1="180" x2="55" y2="210" stroke="#374151" strokeWidth={1.5} />
            <Line x1="55" y1="180" x2="90" y2="200" stroke="#374151" strokeWidth={1.5} />
            {/* Vertical element */}
            <Line x1="55" y1="180" x2="55" y2="80" stroke="#f59e0b" strokeWidth={2.5} />
            <Circle cx={55} cy={78} r={3} fill="#f59e0b" />
            {/* Radiation pattern - omnidirectional donut */}
            <Ellipse cx={55} cy={140} rx={35} ry={12} fill="none" stroke="#f59e0b" strokeWidth={1} strokeDasharray="3,2" opacity={0.5} />
            <Ellipse cx={55} cy={140} rx={28} ry={9} fill="none" stroke="#f59e0b" strokeWidth={0.5} strokeDasharray="2,2" opacity={0.3} />
            {/* Label */}
            <SvgText x="55" y="230" textAnchor="middle" fill="#f59e0b" fontSize={11} fontWeight="bold">Vertical</SvgText>
            <SvgText x="55" y="244" textAnchor="middle" fill="#94a3b8" fontSize={9}>Omni-directional</SvgText>
            <SvgText x="55" y="256" textAnchor="middle" fill="#64748b" fontSize={9}>0 dBd gain</SvgText>
          </G>

          {/* === YAGI (Beam) === */}
          <G>
            {/* Boom */}
            <Line x1="125" y1="140" x2="195" y2="140" stroke="#64748b" strokeWidth={2} />
            {/* Reflector */}
            <Line x1="125" y1="110" x2="125" y2="170" stroke="#374151" strokeWidth={2} />
            {/* Driven element */}
            <Line x1="148" y1="115" x2="148" y2="165" stroke="#10b981" strokeWidth={2.5} />
            {/* Directors */}
            <Line x1="168" y1="120" x2="168" y2="160" stroke="#374151" strokeWidth={1.5} />
            <Line x1="185" y1="125" x2="185" y2="155" stroke="#374151" strokeWidth={1.5} />
            {/* Direction arrow */}
            <Polygon points="200,140 192,134 192,146" fill="#10b981" />
            {/* Radiation pattern - directional */}
            <Path d="M200,140 Q240,120 240,140 Q240,160 200,140" fill="none" stroke="#10b981" strokeWidth={1} strokeDasharray="3,2" opacity={0.5} />
            {/* Label */}
            <SvgText x="160" y="230" textAnchor="middle" fill="#10b981" fontSize={11} fontWeight="bold">Yagi Beam</SvgText>
            <SvgText x="160" y="244" textAnchor="middle" fill="#94a3b8" fontSize={9}>Directional</SvgText>
            <SvgText x="160" y="256" textAnchor="middle" fill="#64748b" fontSize={9}>6-10 dBd gain</SvgText>
          </G>

          {/* === RUBBER DUCK === */}
          <G>
            {/* Radio body */}
            <Rect x={240} y={130} width={30} height={60} rx={4} fill="#1e3a5f" stroke="#2d5a8e" strokeWidth={1.5} />
            {/* Antenna */}
            <Line x1="255" y1="130" x2="255" y2="85" stroke="#ef4444" strokeWidth={3} strokeLinecap="round" />
            {/* Weak radiation */}
            <Path d="M240,120 Q220,110 220,120 Q220,130 240,120" fill="none" stroke="#ef4444" strokeWidth={0.8} strokeDasharray="2,2" opacity={0.4} />
            <Path d="M270,120 Q290,110 290,120 Q290,130 270,120" fill="none" stroke="#ef4444" strokeWidth={0.8} strokeDasharray="2,2" opacity={0.4} />
            {/* Speaker grille */}
            <Line x1="247" y1="160" x2="263" y2="160" stroke="#374151" strokeWidth={0.8} />
            <Line x1="247" y1="163" x2="263" y2="163" stroke="#374151" strokeWidth={0.8} />
            <Line x1="247" y1="166" x2="263" y2="166" stroke="#374151" strokeWidth={0.8} />
            {/* Label */}
            <SvgText x="255" y="230" textAnchor="middle" fill="#ef4444" fontSize={11} fontWeight="bold">Rubber Duck</SvgText>
            <SvgText x="255" y="244" textAnchor="middle" fill="#94a3b8" fontSize={9}>Convenient</SvgText>
            <SvgText x="255" y="256" textAnchor="middle" fill="#64748b" fontSize={9}>-6 dBd (lossy)</SvgText>
          </G>

          {/* Title area */}
          <SvgText x="155" y="55" textAnchor="middle" fill="#64748b" fontSize={10}>↑ Better antenna = more range than more power</SvgText>
        </Svg>
      </View>

      <View style={s.tip}>
        <Text style={s.tipLabel}>EXAM TIP</Text>
        <Text style={s.tipText}>A better antenna beats more power every time. Going from a rubber duck to a J-pole is like boosting your power 10x.</Text>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: { backgroundColor: '#0d1321', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#1e3a5f' },
  title: { fontSize: 16, fontWeight: '800', color: '#e2e8f0', textAlign: 'center', marginBottom: 4 },
  svgWrap: { alignItems: 'center' },
  tip: { marginTop: 8, backgroundColor: 'rgba(16, 185, 129, 0.08)', borderRadius: 10, padding: 12, borderWidth: 1, borderColor: 'rgba(16, 185, 129, 0.2)' },
  tipLabel: { fontSize: 10, fontWeight: '800', color: '#10b981', letterSpacing: 1.5, marginBottom: 4 },
  tipText: { fontSize: 13, color: '#a7f3d0', lineHeight: 20 },
});
