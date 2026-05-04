import { useState, useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, TextInput, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { OPERATORS } from '../../lib/mock/operators';
import type { Capability, LicenseStatus } from '../../lib/types';

const LICENSE_DOT: Record<LicenseStatus, string> = {
  green: '#22c55e', yellow: '#eab308', red: '#ef4444', black: '#6b7280',
};

const CAP_COLORS: Record<Capability, string> = {
  HF: '#8b5cf6', VHF: '#3b82f6', UHF: '#06b6d4', GMRS: '#f97316',
  MeshCore: '#ec4899', Starlink: '#6366f1', GoKit: '#10b981', Solar: '#eab308', Repeater: '#14b8a6',
};

export default function DirectoryScreen() {
  const [query, setQuery] = useState('');
  const [wardFilter, setWardFilter] = useState<string | null>(null);

  const wards = useMemo(() => [...new Set(OPERATORS.map(o => o.ward))].sort(), []);

  const filtered = useMemo(() => {
    let ops = OPERATORS;
    if (query) {
      const q = query.toLowerCase();
      ops = ops.filter(o =>
        o.firstName.toLowerCase().includes(q) ||
        o.lastName.toLowerCase().includes(q) ||
        o.callsign.toLowerCase().includes(q) ||
        o.city.toLowerCase().includes(q)
      );
    }
    if (wardFilter) {
      ops = ops.filter(o => o.ward === wardFilter);
    }
    return ops.sort((a, b) => (a.distanceMi ?? 99) - (b.distanceMi ?? 99));
  }, [query, wardFilter]);

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <View style={s.header}>
        <Text style={s.headerTitle}>Operator Directory</Text>
        <Text style={s.headerCount}>{filtered.length} operators</Text>
      </View>

      <View style={s.searchRow}>
        <View style={s.searchBox}>
          <Ionicons name="search" size={16} color="#64748b" />
          <TextInput
            style={s.searchInput}
            placeholder="Search name, callsign, city..."
            placeholderTextColor="#64748b"
            value={query}
            onChangeText={setQuery}
          />
          {query ? (
            <Pressable onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={18} color="#64748b" />
            </Pressable>
          ) : null}
        </View>
      </View>

      {/* Ward filter chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.chipScroll} contentContainerStyle={s.chipRow}>
        <Pressable
          style={[s.chip, !wardFilter && s.chipActive]}
          onPress={() => setWardFilter(null)}
        >
          <Text style={[s.chipText, !wardFilter && s.chipTextActive]}>All</Text>
        </Pressable>
        {wards.map(w => (
          <Pressable
            key={w}
            style={[s.chip, wardFilter === w && s.chipActive]}
            onPress={() => setWardFilter(wardFilter === w ? null : w)}
          >
            <Text style={[s.chipText, wardFilter === w && s.chipTextActive]}>{w.replace(' Ward', '').replace(' Branch', '')}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <ScrollView style={s.list} contentContainerStyle={{ paddingBottom: 24 }}>
        {filtered.map(op => (
          <Link key={op.id} href={`/operator/${op.id}` as any} asChild>
            <Pressable style={s.opRow}>
              <View style={s.avatar}>
                <Text style={s.avatarText}>{op.firstName[0]}{op.lastName[0]}</Text>
                <View style={[s.licenseDot, { backgroundColor: LICENSE_DOT[op.licenseStatus] }]} />
              </View>
              <View style={{ flex: 1 }}>
                <View style={s.nameRow}>
                  <Text style={s.opName}>{op.firstName} {op.lastName}</Text>
                  {op.callsign ? <Text style={s.callsign}>{op.callsign}</Text> : null}
                </View>
                <Text style={s.opMeta}>{op.licenseClass} · {op.ward}</Text>
                <View style={s.capRow}>
                  {op.capabilities.slice(0, 5).map(c => (
                    <View key={c} style={[s.capBadge, { backgroundColor: CAP_COLORS[c] + '22' }]}>
                      <Text style={[s.capText, { color: CAP_COLORS[c] }]}>{c}</Text>
                    </View>
                  ))}
                  {op.capabilities.length > 5 && (
                    <Text style={s.moreText}>+{op.capabilities.length - 5}</Text>
                  )}
                </View>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                {op.distanceMi !== undefined && (
                  <Text style={s.distance}>{op.distanceMi.toFixed(1)} mi</Text>
                )}
                <Ionicons name="chevron-forward" size={14} color="#64748b" />
              </View>
            </Pressable>
          </Link>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0a0f1a' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 8, paddingBottom: 4 },
  headerTitle: { fontSize: 22, fontWeight: '800', color: '#e2e8f0' },
  headerCount: { fontSize: 12, color: '#64748b' },
  searchRow: { paddingHorizontal: 16, paddingVertical: 8 },
  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1f2937', borderRadius: 10, paddingHorizontal: 12, height: 40, gap: 8 },
  searchInput: { flex: 1, color: '#e2e8f0', fontSize: 14 },
  chipScroll: { maxHeight: 36, marginBottom: 4 },
  chipRow: { paddingHorizontal: 16, gap: 8 },
  chip: { backgroundColor: '#1f2937', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, borderWidth: 0.5, borderColor: '#374151' },
  chipActive: { backgroundColor: '#1e3a5f', borderColor: '#2d5a8e' },
  chipText: { fontSize: 12, color: '#94a3b8', fontWeight: '500' },
  chipTextActive: { color: '#93c5fd' },
  list: { flex: 1, paddingHorizontal: 16, paddingTop: 8 },
  opRow: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#111827', borderRadius: 12, padding: 14, marginBottom: 8, borderWidth: 0.5, borderColor: '#374151' },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#1e3a5f', justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  licenseDot: { position: 'absolute', bottom: 0, right: 0, width: 12, height: 12, borderRadius: 6, borderWidth: 2, borderColor: '#111827' },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  opName: { fontSize: 14, fontWeight: '600', color: '#e2e8f0' },
  callsign: { fontSize: 11, fontFamily: 'monospace', color: '#93c5fd', backgroundColor: '#1e3a5f33', paddingHorizontal: 4, paddingVertical: 1, borderRadius: 3 },
  opMeta: { fontSize: 11, color: '#64748b', marginTop: 2 },
  capRow: { flexDirection: 'row', gap: 4, marginTop: 4, flexWrap: 'wrap' },
  capBadge: { paddingHorizontal: 6, paddingVertical: 1, borderRadius: 4 },
  capText: { fontSize: 9, fontWeight: '600' },
  moreText: { fontSize: 9, color: '#64748b', alignSelf: 'center' },
  distance: { fontSize: 11, color: '#94a3b8', fontWeight: '500', marginBottom: 4 },
});
