import { View, Text, ScrollView, StyleSheet, Pressable, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { CHAIN, ESCALATION } from '../lib/mock/chain';

const LEVEL_COLORS: Record<string, string> = {
  Area: '#8b5cf6', Council: '#3b82f6', Stake: '#10b981', Ward: '#f59e0b',
};

export default function CommPlanScreen() {
  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <View style={s.topBar}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <Ionicons name="chevron-back" size={24} color="#e2e8f0" />
        </Pressable>
        <Text style={s.topTitle}>Communication Plan</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 32 }}>
        <View style={s.offlineBadge}>
          <Ionicons name="cloud-offline" size={14} color="#10b981" />
          <Text style={s.offlineText}>Available offline — cached on device</Text>
        </View>

        {/* Chain of Command */}
        <Text style={s.sectionLabel}>CHAIN OF COMMAND</Text>
        {CHAIN.map((node, i) => (
          <View key={i} style={s.card}>
            <View style={s.nodeHeader}>
              <View style={[s.levelBadge, { backgroundColor: (LEVEL_COLORS[node.level] || '#64748b') + '22' }]}>
                <Text style={[s.levelText, { color: LEVEL_COLORS[node.level] || '#64748b' }]}>{node.level}</Text>
              </View>
              {i < CHAIN.length - 1 && (
                <View style={s.connector}>
                  <Ionicons name="arrow-down" size={14} color="#374151" />
                </View>
              )}
            </View>
            <Text style={s.nodeName}>{node.name}</Text>
            <View style={s.leaderRow}>
              <Text style={s.leaderName}>{node.leader}</Text>
              {node.callsign && <Text style={s.callsign}>{node.callsign}</Text>}
            </View>
            {node.primaryFreq && (
              <View style={s.freqRow}>
                <Ionicons name="radio" size={12} color="#93c5fd" />
                <Text style={s.freqText}>{node.primaryFreq}</Text>
              </View>
            )}
            <View style={s.contactRow}>
              <Pressable style={s.contactBtn} onPress={() => Linking.openURL(`tel:${node.phone}`)}>
                <Ionicons name="call" size={14} color="#10b981" />
                <Text style={s.contactBtnText}>{node.phone}</Text>
              </Pressable>
            </View>
            {node.notes && <Text style={s.notesText}>{node.notes}</Text>}
          </View>
        ))}

        {/* Escalation Procedure */}
        <Text style={[s.sectionLabel, { marginTop: 8 }]}>ESCALATION PROCEDURE</Text>
        <View style={s.card}>
          {ESCALATION.map((step, i) => (
            <View key={i} style={s.stepRow}>
              <View style={s.stepNum}>
                <Text style={s.stepNumText}>{i + 1}</Text>
              </View>
              <Text style={s.stepText}>{step}</Text>
            </View>
          ))}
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
  sectionLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 1.5, color: '#64748b', paddingHorizontal: 4 },
  card: { backgroundColor: '#111827', borderRadius: 12, padding: 16, borderWidth: 0.5, borderColor: '#374151' },
  nodeHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  levelBadge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 6 },
  levelText: { fontSize: 11, fontWeight: '700', letterSpacing: 0.5 },
  connector: { marginLeft: 'auto' },
  nodeName: { fontSize: 14, fontWeight: '600', color: '#e2e8f0', marginBottom: 4 },
  leaderRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  leaderName: { fontSize: 13, color: '#94a3b8' },
  callsign: { fontSize: 11, fontFamily: 'monospace', color: '#93c5fd', backgroundColor: '#1e3a5f33', paddingHorizontal: 4, paddingVertical: 1, borderRadius: 3 },
  freqRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 6 },
  freqText: { fontSize: 11, fontFamily: 'monospace', color: '#93c5fd' },
  contactRow: { marginTop: 8 },
  contactBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  contactBtnText: { fontSize: 12, color: '#10b981' },
  notesText: { fontSize: 11, color: '#64748b', marginTop: 6, fontStyle: 'italic' },
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 10 },
  stepNum: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#1e3a5f', justifyContent: 'center', alignItems: 'center' },
  stepNumText: { fontSize: 12, fontWeight: '700', color: '#93c5fd' },
  stepText: { flex: 1, fontSize: 13, color: '#e2e8f0', lineHeight: 20 },
});
