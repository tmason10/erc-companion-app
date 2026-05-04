import { View, Text, ScrollView, StyleSheet, Pressable, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';
import { getOperator } from '../../lib/mock/operators';
import type { Capability, LicenseStatus } from '../../lib/types';

const LICENSE_DOT: Record<LicenseStatus, string> = {
  green: '#22c55e', yellow: '#eab308', red: '#ef4444', black: '#6b7280',
};
const LICENSE_LABEL: Record<LicenseStatus, string> = {
  green: 'Current', yellow: 'Expiring Soon', red: 'Expired', black: 'No License',
};
const CAP_COLORS: Record<Capability, string> = {
  HF: '#8b5cf6', VHF: '#3b82f6', UHF: '#06b6d4', GMRS: '#f97316',
  MeshCore: '#ec4899', Starlink: '#6366f1', GoKit: '#10b981', Solar: '#eab308', Repeater: '#14b8a6',
};

export default function OperatorDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const op = getOperator(id);

  if (!op) {
    return (
      <SafeAreaView style={s.safe}>
        <Text style={s.errorText}>Operator not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <View style={s.topBar}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <Ionicons name="chevron-back" size={24} color="#e2e8f0" />
        </Pressable>
        <Text style={s.topTitle}>Operator Detail</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 32 }}>
        {/* Profile card */}
        <View style={s.card}>
          <View style={s.profileRow}>
            <View style={s.avatar}>
              <Text style={s.avatarText}>{op.firstName[0]}{op.lastName[0]}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.name}>{op.firstName} {op.lastName}</Text>
              {op.callsign ? (
                <View style={s.callsignBadge}>
                  <Text style={s.callsignText}>{op.callsign}</Text>
                </View>
              ) : null}
              <Text style={s.meta}>{op.role} · {op.ward}</Text>
            </View>
          </View>

          {/* License */}
          <View style={s.licenseRow}>
            <View style={[s.dot, { backgroundColor: LICENSE_DOT[op.licenseStatus] }]} />
            <Text style={s.licenseText}>{op.licenseClass}</Text>
            <Text style={s.licenseStatus}>{LICENSE_LABEL[op.licenseStatus]}</Text>
            {op.licenseExpires ? (
              <Text style={s.licenseExpiry}>Exp: {op.licenseExpires}</Text>
            ) : null}
          </View>
        </View>

        {/* Capabilities */}
        <View style={s.card}>
          <Text style={s.sectionLabel}>CAPABILITIES</Text>
          <View style={s.capGrid}>
            {op.capabilities.map(c => (
              <View key={c} style={[s.capBadge, { backgroundColor: CAP_COLORS[c] + '22' }]}>
                <Text style={[s.capText, { color: CAP_COLORS[c] }]}>{c}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Location */}
        <View style={s.card}>
          <Text style={s.sectionLabel}>LOCATION</Text>
          <Text style={s.infoText}>{op.city}, TX {op.zip}</Text>
          {op.distanceMi !== undefined && (
            <Text style={s.distanceText}>{op.distanceMi.toFixed(1)} miles from you</Text>
          )}
        </View>

        {/* Contact actions */}
        <View style={s.actionRow}>
          <Pressable style={s.actionBtn} onPress={() => Linking.openURL(`tel:${op.phone}`)}>
            <Ionicons name="call" size={20} color="#10b981" />
            <Text style={s.actionText}>Call</Text>
          </Pressable>
          <Pressable style={s.actionBtn} onPress={() => Linking.openURL(`sms:${op.phone}`)}>
            <Ionicons name="chatbubble" size={20} color="#3b82f6" />
            <Text style={s.actionText}>Text</Text>
          </Pressable>
          <Pressable style={s.actionBtn} onPress={() => Linking.openURL(`mailto:${op.email}`)}>
            <Ionicons name="mail" size={20} color="#f59e0b" />
            <Text style={s.actionText}>Email</Text>
          </Pressable>
        </View>

        {/* Notes */}
        {op.notes && (
          <View style={s.card}>
            <Text style={s.sectionLabel}>NOTES</Text>
            <Text style={s.notesText}>{op.notes}</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0a0f1a' },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8, paddingVertical: 8 },
  backBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  topTitle: { fontSize: 16, fontWeight: '600', color: '#e2e8f0' },
  errorText: { color: '#ef4444', textAlign: 'center', marginTop: 40, fontSize: 16 },
  card: { backgroundColor: '#111827', borderRadius: 12, padding: 16, borderWidth: 0.5, borderColor: '#374151' },
  profileRow: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 12 },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#1e3a5f', justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#fff', fontWeight: '700', fontSize: 20 },
  name: { fontSize: 20, fontWeight: '700', color: '#e2e8f0' },
  callsignBadge: { alignSelf: 'flex-start', backgroundColor: '#1e3a5f', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4, marginTop: 4 },
  callsignText: { fontSize: 13, fontFamily: 'monospace', color: '#fff', fontWeight: '600' },
  meta: { fontSize: 12, color: '#94a3b8', marginTop: 4 },
  licenseRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingTop: 8, borderTopWidth: 0.5, borderTopColor: '#374151' },
  dot: { width: 10, height: 10, borderRadius: 5 },
  licenseText: { fontSize: 13, fontWeight: '600', color: '#e2e8f0' },
  licenseStatus: { fontSize: 12, color: '#94a3b8' },
  licenseExpiry: { fontSize: 11, color: '#64748b', marginLeft: 'auto' },
  sectionLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 1.5, color: '#64748b', marginBottom: 8 },
  capGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  capBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  capText: { fontSize: 12, fontWeight: '600' },
  infoText: { fontSize: 14, color: '#e2e8f0' },
  distanceText: { fontSize: 12, color: '#94a3b8', marginTop: 4 },
  actionRow: { flexDirection: 'row', gap: 12 },
  actionBtn: { flex: 1, backgroundColor: '#111827', borderRadius: 12, padding: 14, alignItems: 'center', gap: 6, borderWidth: 0.5, borderColor: '#374151' },
  actionText: { fontSize: 12, fontWeight: '600', color: '#e2e8f0' },
  notesText: { fontSize: 13, color: '#f59e0b', lineHeight: 20 },
});
