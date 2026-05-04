import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { NETS } from '../../lib/mock/nets';

const TYPE_COLORS: Record<string, string> = {
  Amateur: '#3b82f6', GMRS: '#f97316', HF: '#8b5cf6', Emergency: '#ef4444',
};

function getTimeUntil(dateStr: string): string {
  if (!dateStr) return 'On demand';
  const diff = new Date(dateStr).getTime() - Date.now();
  if (diff < 0) return 'Now';
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  if (days > 0) return `${days}d ${hours}h`;
  const mins = Math.floor((diff % 3600000) / 60000);
  return `${hours}h ${mins}m`;
}

export default function NetsScreen() {
  const upcoming = [...NETS].sort((a, b) => {
    if (!a.nextDate) return 1;
    if (!b.nextDate) return -1;
    return a.nextDate.localeCompare(b.nextDate);
  });

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <View style={s.header}>
        <Text style={s.headerTitle}>Net Schedule</Text>
      </View>

      <ScrollView style={s.list} contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 24 }}>
        {upcoming.map(net => (
          <View key={net.id} style={s.card}>
            <View style={s.topRow}>
              <View style={[s.typeBadge, { backgroundColor: (TYPE_COLORS[net.type] || '#64748b') + '22' }]}>
                <Text style={[s.typeText, { color: TYPE_COLORS[net.type] || '#64748b' }]}>{net.type}</Text>
              </View>
              <Text style={s.countdown}>{getTimeUntil(net.nextDate)}</Text>
            </View>

            <Text style={s.netName}>{net.name}</Text>
            <Text style={s.netMeta}>{net.cadence} · {net.time}</Text>

            <View style={s.freqRow}>
              <View style={s.freqBadge}>
                <Text style={s.freqText}>{net.frequency}</Text>
              </View>
              <Text style={s.modeText}>{net.mode}</Text>
            </View>

            <View style={s.bottomRow}>
              {net.ncs ? <Text style={s.ncsText}>NCS: {net.ncs}</Text> : null}
              <View style={{ flex: 1 }} />
              <Text style={s.rosterText}>{net.rosterCount} operators</Text>
            </View>

            {net.myStreak > 0 && (
              <View style={s.streakRow}>
                <Ionicons name="flame" size={14} color="#f59e0b" />
                <Text style={s.streakText}>{net.myStreak} week streak</Text>
                {net.lastCheckIn && (
                  <Text style={s.lastCheckIn}>Last: {new Date(net.lastCheckIn).toLocaleDateString()}</Text>
                )}
              </View>
            )}

            {net.type !== 'Emergency' && (
              <Pressable style={s.checkInBtn}>
                <Ionicons name="checkmark-circle" size={16} color="#10b981" />
                <Text style={s.checkInText}>Check In</Text>
              </Pressable>
            )}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0a0f1a' },
  header: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 4 },
  headerTitle: { fontSize: 22, fontWeight: '800', color: '#e2e8f0' },
  list: { flex: 1 },
  card: { backgroundColor: '#111827', borderRadius: 12, padding: 16, borderWidth: 0.5, borderColor: '#374151', gap: 8 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  typeText: { fontSize: 10, fontWeight: '700', letterSpacing: 0.5 },
  countdown: { fontSize: 14, fontWeight: '700', color: '#2d5a8e' },
  netName: { fontSize: 16, fontWeight: '600', color: '#e2e8f0' },
  netMeta: { fontSize: 12, color: '#94a3b8' },
  freqRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  freqBadge: { backgroundColor: '#1e3a5f', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  freqText: { fontSize: 12, fontFamily: 'monospace', color: '#93c5fd', fontWeight: '600' },
  modeText: { fontSize: 12, color: '#64748b' },
  bottomRow: { flexDirection: 'row', alignItems: 'center' },
  ncsText: { fontSize: 11, color: '#94a3b8' },
  rosterText: { fontSize: 11, color: '#64748b' },
  streakRow: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingTop: 4 },
  streakText: { fontSize: 12, color: '#f59e0b', fontWeight: '500' },
  lastCheckIn: { fontSize: 11, color: '#64748b', marginLeft: 'auto' },
  checkInBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: '#064e3b', borderRadius: 8, paddingVertical: 10, marginTop: 4 },
  checkInText: { fontSize: 14, fontWeight: '600', color: '#10b981' },
});
