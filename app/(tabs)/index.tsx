import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { ME, SAMPLE_ALERT } from '../../lib/mock/me';
import { NETS } from '../../lib/mock/nets';

const QUICK_ACTIONS = [
  { href: '/directory' as const, label: 'Directory', icon: 'people' as const, desc: 'Operators near you' },
  { href: '/nets' as const, label: 'Nets', icon: 'radio' as const, desc: 'Net schedule' },
  { href: '/training' as const, label: 'Training', icon: 'book' as const, desc: 'Guides & materials' },
  { href: '/frequencies' as const, label: 'Frequencies', icon: 'cellular' as const, desc: 'Quick reference' },
  { href: '/contact-sheet' as const, label: 'Contact Sheet', icon: 'document-text' as const, desc: 'My emergency info' },
  { href: '/readiness' as const, label: 'Readiness', icon: 'clipboard' as const, desc: 'My assessment' },
];

function getTimeUntil(dateStr: string): string {
  if (!dateStr) return '';
  const diff = new Date(dateStr).getTime() - Date.now();
  if (diff < 0) return 'Now';
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  if (days > 0) return `${days}d ${hours}h`;
  const mins = Math.floor((diff % 3600000) / 60000);
  return `${hours}h ${mins}m`;
}

export default function HomeScreen() {
  const upcoming = NETS.filter((n) => n.nextDate).sort((a, b) => a.nextDate.localeCompare(b.nextDate));
  const next = upcoming[0];

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <ScrollView style={s.scroll} contentContainerStyle={s.content}>
        {/* Header */}
        <View style={s.header}>
          <Text style={s.headerTitle}>ERC Companion</Text>
          <View style={s.syncBadge}>
            <View style={s.syncDot} />
            <Text style={s.syncText}>Synced</Text>
          </View>
        </View>

        {/* Operator Card */}
        <View style={s.card}>
          <View style={s.row}>
            <View style={s.avatar}>
              <Text style={s.avatarText}>{ME.firstName[0]}{ME.lastName[0]}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <View style={[s.row, { gap: 8 }]}>
                <Text style={s.name}>{ME.firstName} {ME.lastName}</Text>
                <View style={s.callsignBadge}>
                  <Text style={s.callsignText}>{ME.callsign}</Text>
                </View>
              </View>
              <Text style={s.dimText}>{ME.licenseClass} · License good thru {ME.licenseExpires.slice(0, 7)}</Text>
              <Text style={s.faintText}>{ME.ward} · {ME.stake}</Text>
            </View>
          </View>
        </View>

        {/* Alert Banner */}
        <View style={s.alertCard}>
          <View style={s.row}>
            <View style={s.alertIcon}>
              <Ionicons name="warning" size={16} color="#fbbf24" />
            </View>
            <View style={{ flex: 1 }}>
              <View style={[s.row, { gap: 8, marginBottom: 2 }]}>
                <Text style={s.alertLevel}>{SAMPLE_ALERT.level.toUpperCase()}</Text>
                <View style={s.pulseDot} />
              </View>
              <Text style={s.alertTitle}>{SAMPLE_ALERT.title}</Text>
              <Text style={s.alertBody}>{SAMPLE_ALERT.body}</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#64748b" />
          </View>
        </View>

        {/* Next Net */}
        {next && (
          <View style={s.card}>
            <View style={[s.row, { marginBottom: 8 }]}>
              <Ionicons name="radio" size={16} color="#2d5a8e" />
              <Text style={s.sectionLabel}>NEXT NET</Text>
              <View style={{ flex: 1 }} />
              <Text style={s.countdown}>{getTimeUntil(next.nextDate)}</Text>
            </View>
            <Text style={s.netName}>{next.name}</Text>
            <Text style={s.dimText}>{next.cadence} · {next.time}</Text>
            <View style={[s.row, { marginTop: 8, gap: 12 }]}>
              <View style={s.freqBadge}>
                <Text style={s.freqText}>{next.frequency}</Text>
              </View>
              <Text style={s.faintText}>{next.mode}</Text>
            </View>
            <View style={[s.row, { marginTop: 8 }]}>
              <Ionicons name="flame" size={14} color="#f59e0b" />
              <Text style={s.streakText}>{next.myStreak} week streak</Text>
            </View>
          </View>
        )}

        {/* Quick Actions */}
        <Text style={s.sectionHeader}>Quick Actions</Text>
        <View style={s.grid}>
          {QUICK_ACTIONS.map((q) => (
            <Link key={q.label} href={q.href} asChild>
              <Pressable style={s.actionCard}>
                <Ionicons name={q.icon} size={22} color="#2d5a8e" style={{ marginBottom: 6 }} />
                <Text style={s.actionLabel}>{q.label}</Text>
                <Text style={s.actionDesc}>{q.desc}</Text>
              </Pressable>
            </Link>
          ))}
        </View>

        {/* Footer */}
        <View style={s.footer}>
          <Ionicons name="sync" size={11} color="#64748b" />
          <Text style={s.footerText}>Companion app · ERCconnect.org · Demo data</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0a0f1a' },
  scroll: { flex: 1 },
  content: { padding: 16, paddingBottom: 24, gap: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  headerTitle: { fontSize: 22, fontWeight: '800', color: '#e2e8f0' },
  syncBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#064e3b', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 },
  syncDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#10b981' },
  syncText: { fontSize: 10, fontWeight: '600', color: '#10b981' },
  card: { backgroundColor: '#111827', borderRadius: 12, padding: 16, borderWidth: 0.5, borderColor: '#374151' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#1e3a5f', justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  name: { fontSize: 16, fontWeight: '600', color: '#e2e8f0' },
  callsignBadge: { backgroundColor: '#1e3a5f', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  callsignText: { fontSize: 11, fontFamily: 'monospace', color: '#fff', fontWeight: '600' },
  dimText: { fontSize: 12, color: '#94a3b8', marginTop: 2 },
  faintText: { fontSize: 11, color: '#64748b', marginTop: 2 },
  alertCard: { backgroundColor: 'rgba(120, 53, 15, 0.3)', borderRadius: 12, padding: 16, borderWidth: 0.5, borderColor: '#92400e', borderLeftWidth: 4, borderLeftColor: '#f59e0b' },
  alertIcon: { width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(245, 158, 11, 0.15)', justifyContent: 'center', alignItems: 'center' },
  alertLevel: { fontSize: 10, fontWeight: '800', letterSpacing: 1.5, color: '#fbbf24' },
  pulseDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#fbbf24' },
  alertTitle: { fontSize: 14, fontWeight: '600', color: '#e2e8f0', marginTop: 2 },
  alertBody: { fontSize: 12, color: '#94a3b8', marginTop: 4, lineHeight: 18 },
  sectionLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 1.5, color: '#64748b' },
  countdown: { fontSize: 14, fontWeight: '700', color: '#2d5a8e' },
  netName: { fontSize: 15, fontWeight: '600', color: '#e2e8f0' },
  freqBadge: { backgroundColor: '#1e3a5f', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  freqText: { fontSize: 12, fontFamily: 'monospace', color: '#93c5fd', fontWeight: '600' },
  streakText: { fontSize: 12, color: '#f59e0b', fontWeight: '500' },
  sectionHeader: { fontSize: 10, fontWeight: '700', letterSpacing: 1.5, color: '#64748b', textTransform: 'uppercase', marginBottom: -8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  actionCard: { width: '47%', backgroundColor: '#111827', borderRadius: 12, padding: 16, borderWidth: 0.5, borderColor: '#374151' },
  actionLabel: { fontSize: 14, fontWeight: '600', color: '#e2e8f0' },
  actionDesc: { fontSize: 11, color: '#64748b', marginTop: 2 },
  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 6, paddingVertical: 16 },
  footerText: { fontSize: 10, color: '#64748b' },
});
