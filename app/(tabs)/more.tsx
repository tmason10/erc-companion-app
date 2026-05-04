import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { ME } from '../../lib/mock/me';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

const ITEMS: { href: string; label: string; icon: IconName; desc: string }[] = [
  { href: '/contact-sheet', label: 'Emergency Contact Sheet', icon: 'document-text', desc: 'My personal info — offline available' },
  { href: '/comm-plan', label: 'Stake Communication Plan', icon: 'git-branch', desc: 'Chain of command + escalation' },
  { href: '/frequencies', label: 'Frequency Reference', icon: 'cellular', desc: 'All nets + simplex frequencies' },
  { href: '/readiness', label: 'My Readiness Assessment', icon: 'clipboard', desc: 'Track your preparedness' },
  { href: '', label: 'Profile', icon: 'person', desc: 'Edit my information' },
  { href: '', label: 'Settings', icon: 'settings', desc: 'Notifications, sync, storage' },
  { href: '', label: 'About ERC Companion', icon: 'information-circle', desc: 'Version, credits, support' },
];

export default function MoreScreen() {
  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <View style={s.header}>
        <Text style={s.headerTitle}>More</Text>
      </View>

      <ScrollView style={s.list} contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 24 }}>
        {/* Profile card */}
        <View style={s.profileCard}>
          <View style={s.avatar}>
            <Text style={s.avatarText}>{ME.firstName[0]}{ME.lastName[0]}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.profileName}>{ME.firstName} {ME.lastName}</Text>
            <Text style={s.profileMeta}>{ME.callsign} · {ME.licenseClass}</Text>
            <Text style={s.profileWard}>{ME.ward}</Text>
          </View>
        </View>

        {/* Menu items */}
        <View style={s.menuCard}>
          {ITEMS.map((item, i) => {
            const Row = (
              <View style={[s.menuRow, i < ITEMS.length - 1 && s.menuBorder]}>
                <View style={s.menuIcon}>
                  <Ionicons name={item.icon} size={17} color="#2d5a8e" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={s.menuLabel}>{item.label}</Text>
                  <Text style={s.menuDesc}>{item.desc}</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color="#64748b" />
              </View>
            );
            return item.href ? (
              <Link key={item.label} href={item.href as any} asChild>
                <Pressable>{Row}</Pressable>
              </Link>
            ) : (
              <Pressable key={item.label}>{Row}</Pressable>
            );
          })}
        </View>

        {/* Logout */}
        <Pressable style={s.logoutBtn}>
          <Ionicons name="log-out" size={18} color="#ef4444" />
          <Text style={s.logoutText}>Log Out</Text>
        </Pressable>

        <Text style={s.version}>ERC Companion v0.1.0 · Demo build · 2026</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0a0f1a' },
  header: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 4 },
  headerTitle: { fontSize: 22, fontWeight: '800', color: '#e2e8f0' },
  list: { flex: 1 },
  profileCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#111827', borderRadius: 12, padding: 16, borderWidth: 0.5, borderColor: '#374151' },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#1e3a5f', justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  profileName: { fontSize: 14, fontWeight: '600', color: '#e2e8f0' },
  profileMeta: { fontSize: 12, color: '#94a3b8', marginTop: 2 },
  profileWard: { fontSize: 11, color: '#64748b', marginTop: 2 },
  menuCard: { backgroundColor: '#111827', borderRadius: 12, borderWidth: 0.5, borderColor: '#374151', overflow: 'hidden' },
  menuRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 14 },
  menuBorder: { borderBottomWidth: 0.5, borderBottomColor: '#374151' },
  menuIcon: { width: 36, height: 36, borderRadius: 8, backgroundColor: '#1f2937', justifyContent: 'center', alignItems: 'center' },
  menuLabel: { fontSize: 14, fontWeight: '500', color: '#e2e8f0' },
  menuDesc: { fontSize: 11, color: '#64748b', marginTop: 1 },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#111827', borderRadius: 12, padding: 14, borderWidth: 0.5, borderColor: '#374151' },
  logoutText: { fontSize: 14, fontWeight: '600', color: '#ef4444' },
  version: { textAlign: 'center', fontSize: 10, color: '#64748b', paddingTop: 8 },
});
