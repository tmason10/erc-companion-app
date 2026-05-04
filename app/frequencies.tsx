import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { getFrequenciesByCategory } from '../lib/mock/frequencies';

const CAT_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  'Local Nets': 'radio',
  'Storehouse Nets': 'radio',
  'HF Nets': 'globe',
  '2M Simplex': 'cellular',
  '70cm Simplex': 'cellular',
  'GMRS': 'walkie-talkie' as any,
};

export default function FrequenciesScreen() {
  const groups = getFrequenciesByCategory();

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <View style={s.topBar}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <Ionicons name="chevron-back" size={24} color="#e2e8f0" />
        </Pressable>
        <Text style={s.topTitle}>Frequency Reference</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 32 }}>
        <View style={s.offlineBadge}>
          <Ionicons name="cloud-offline" size={14} color="#10b981" />
          <Text style={s.offlineText}>Available offline — cached on device</Text>
        </View>

        {groups.map(group => (
          <View key={group.category}>
            <Text style={s.catLabel}>{group.category.toUpperCase()}</Text>
            <View style={s.card}>
              {group.entries.map((f, i) => (
                <View key={f.id} style={[s.freqRow, i < group.entries.length - 1 && s.freqBorder]}>
                  <View style={{ flex: 1 }}>
                    <View style={s.freqHeader}>
                      <View style={s.freqBadge}>
                        <Text style={s.freqText}>{f.frequency}</Text>
                      </View>
                      <Text style={s.modeText}>{f.mode}</Text>
                    </View>
                    <Text style={s.purposeText}>{f.purpose}</Text>
                    {f.schedule && <Text style={s.scheduleText}>{f.schedule}</Text>}
                    {f.notes && <Text style={s.notesText}>{f.notes}</Text>}
                  </View>
                </View>
              ))}
            </View>
          </View>
        ))}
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
  catLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 1.5, color: '#64748b', marginBottom: 8, paddingHorizontal: 4 },
  card: { backgroundColor: '#111827', borderRadius: 12, borderWidth: 0.5, borderColor: '#374151', overflow: 'hidden' },
  freqRow: { padding: 14 },
  freqBorder: { borderBottomWidth: 0.5, borderBottomColor: '#374151' },
  freqHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  freqBadge: { backgroundColor: '#1e3a5f', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  freqText: { fontSize: 13, fontFamily: 'monospace', color: '#93c5fd', fontWeight: '700' },
  modeText: { fontSize: 11, color: '#64748b' },
  purposeText: { fontSize: 13, color: '#e2e8f0', fontWeight: '500' },
  scheduleText: { fontSize: 11, color: '#94a3b8', marginTop: 2 },
  notesText: { fontSize: 11, color: '#f59e0b', marginTop: 2, fontStyle: 'italic' },
});
