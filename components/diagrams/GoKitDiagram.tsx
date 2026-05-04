import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const KIT_ITEMS = [
  { icon: 'radio' as const, label: 'HT Radio', detail: 'Charged + programmed', color: '#f59e0b', priority: 'ESSENTIAL' },
  { icon: 'battery-charging' as const, label: 'Batteries', detail: '72 hrs minimum', color: '#f59e0b', priority: 'ESSENTIAL' },
  { icon: 'cellular' as const, label: 'Better Antenna', detail: 'Roll-up J-pole or slim-jim', color: '#f59e0b', priority: 'ESSENTIAL' },
  { icon: 'document-text' as const, label: 'Freq Reference', detail: 'Laminated card', color: '#f59e0b', priority: 'ESSENTIAL' },
  { icon: 'headset' as const, label: 'Headset/Earpiece', detail: 'Hands-free ops', color: '#10b981', priority: 'IMPORTANT' },
  { icon: 'git-network' as const, label: 'Cables & Adapters', detail: 'SMA, BNC, power', color: '#10b981', priority: 'IMPORTANT' },
  { icon: 'pencil' as const, label: 'Notepad + Pens', detail: 'Log traffic', color: '#10b981', priority: 'IMPORTANT' },
  { icon: 'flashlight' as const, label: 'Flashlight', detail: 'Night operations', color: '#60a5fa', priority: 'RECOMMENDED' },
];

export default function GoKitDiagram() {
  return (
    <View style={s.container}>
      <View style={s.header}>
        <Ionicons name="bag-handle" size={20} color="#f59e0b" />
        <Text style={s.title}>ERC Go-Kit Checklist</Text>
      </View>
      <Text style={s.subtitle}>Ready in 15 minutes or less</Text>

      {KIT_ITEMS.map((item, i) => (
        <View key={i} style={s.itemRow}>
          <View style={[s.iconCircle, { borderColor: item.color }]}>
            <Ionicons name={item.icon} size={16} color={item.color} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.itemLabel}>{item.label}</Text>
            <Text style={s.itemDetail}>{item.detail}</Text>
          </View>
          <View style={[s.badge, {
            backgroundColor: item.priority === 'ESSENTIAL' ? 'rgba(245, 158, 11, 0.15)' :
              item.priority === 'IMPORTANT' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(96, 165, 250, 0.15)',
          }]}>
            <Text style={[s.badgeText, {
              color: item.priority === 'ESSENTIAL' ? '#f59e0b' :
                item.priority === 'IMPORTANT' ? '#10b981' : '#60a5fa',
            }]}>{item.priority}</Text>
          </View>
        </View>
      ))}

      <View style={s.rule}>
        <Ionicons name="time" size={14} color="#ef4444" />
        <Text style={s.ruleText}>Plan for 72 hours of self-sufficiency</Text>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: { backgroundColor: '#0d1321', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#1e3a5f', gap: 6 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8, justifyContent: 'center' },
  title: { fontSize: 16, fontWeight: '800', color: '#e2e8f0' },
  subtitle: { fontSize: 12, color: '#64748b', textAlign: 'center', marginBottom: 4 },
  itemRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 6, borderBottomWidth: 0.5, borderBottomColor: '#1f2937' },
  iconCircle: { width: 32, height: 32, borderRadius: 16, borderWidth: 1.5, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.03)' },
  itemLabel: { fontSize: 14, fontWeight: '600', color: '#e2e8f0' },
  itemDetail: { fontSize: 11, color: '#64748b' },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  badgeText: { fontSize: 8, fontWeight: '800', letterSpacing: 1 },
  rule: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6, backgroundColor: 'rgba(239, 68, 68, 0.08)', borderRadius: 10, padding: 12, borderWidth: 1, borderColor: 'rgba(239, 68, 68, 0.2)' },
  ruleText: { fontSize: 13, color: '#fca5a5', fontWeight: '600' },
});
