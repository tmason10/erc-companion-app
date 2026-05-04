import { View, Text, ScrollView, StyleSheet, Pressable, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ME } from '../lib/mock/me';

export default function ContactSheetScreen() {
  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <View style={s.topBar}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <Ionicons name="chevron-back" size={24} color="#e2e8f0" />
        </Pressable>
        <Text style={s.topTitle}>Emergency Contact Sheet</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 32 }}>
        <View style={s.offlineBadge}>
          <Ionicons name="cloud-offline" size={14} color="#10b981" />
          <Text style={s.offlineText}>Available offline — cached on device</Text>
        </View>

        {/* Personal Info */}
        <View style={s.card}>
          <Text style={s.sectionLabel}>OPERATOR INFORMATION</Text>
          <View style={s.infoRow}>
            <Text style={s.label}>Name</Text>
            <Text style={s.value}>{ME.firstName} {ME.lastName}</Text>
          </View>
          <View style={s.infoRow}>
            <Text style={s.label}>Callsign</Text>
            <Text style={s.valueMono}>{ME.callsign}</Text>
          </View>
          <View style={s.infoRow}>
            <Text style={s.label}>License</Text>
            <Text style={s.value}>{ME.licenseClass} — Exp: {ME.licenseExpires}</Text>
          </View>
          <View style={s.infoRow}>
            <Text style={s.label}>Phone</Text>
            <Pressable onPress={() => Linking.openURL(`tel:${ME.phone}`)}>
              <Text style={s.valueLink}>{ME.phone}</Text>
            </Pressable>
          </View>
          <View style={s.infoRow}>
            <Text style={s.label}>Email</Text>
            <Text style={s.value}>{ME.email}</Text>
          </View>
          <View style={s.infoRow}>
            <Text style={s.label}>Ward</Text>
            <Text style={s.value}>{ME.ward}</Text>
          </View>
          <View style={s.infoRow}>
            <Text style={s.label}>Stake</Text>
            <Text style={s.value}>{ME.stake}</Text>
          </View>
        </View>

        {/* Capabilities */}
        <View style={s.card}>
          <Text style={s.sectionLabel}>CAPABILITIES</Text>
          <View style={s.capRow}>
            {ME.capabilities.map(c => (
              <View key={c} style={s.capBadge}>
                <Text style={s.capText}>{c}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Print reminder */}
        <View style={s.card}>
          <View style={s.printRow}>
            <Ionicons name="print" size={18} color="#f59e0b" />
            <View style={{ flex: 1 }}>
              <Text style={s.printTitle}>Print a Copy</Text>
              <Text style={s.printDesc}>Keep a printed copy in your go bag and vehicle. This info is available offline in the app, but a paper backup is always smart.</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0a0f1a' },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8, paddingVertical: 8 },
  backBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  topTitle: { fontSize: 16, fontWeight: '600', color: '#e2e8f0' },
  offlineBadge: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: 'rgba(6, 78, 59, 0.3)', borderRadius: 10, padding: 10, borderWidth: 0.5, borderColor: 'rgba(21, 128, 61, 0.4)' },
  offlineText: { fontSize: 12, color: '#10b981', fontWeight: '500' },
  card: { backgroundColor: '#111827', borderRadius: 12, padding: 16, borderWidth: 0.5, borderColor: '#374151' },
  sectionLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 1.5, color: '#64748b', marginBottom: 12 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 0.5, borderBottomColor: '#374151' },
  label: { fontSize: 12, color: '#64748b', fontWeight: '500' },
  value: { fontSize: 13, color: '#e2e8f0', fontWeight: '500', textAlign: 'right', maxWidth: '60%' },
  valueMono: { fontSize: 13, fontFamily: 'monospace', color: '#93c5fd', fontWeight: '700' },
  valueLink: { fontSize: 13, color: '#10b981', fontWeight: '500' },
  capRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  capBadge: { backgroundColor: '#1e3a5f', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  capText: { fontSize: 12, color: '#93c5fd', fontWeight: '600' },
  printRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  printTitle: { fontSize: 14, fontWeight: '600', color: '#f59e0b' },
  printDesc: { fontSize: 12, color: '#94a3b8', marginTop: 4, lineHeight: 18 },
});
