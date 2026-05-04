import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { MY_READINESS, WARD_READINESS } from '../lib/mock/readiness';

export default function ReadinessScreen() {
  const done = MY_READINESS.filter(r => r.completed).length;
  const total = MY_READINESS.length;
  const pct = Math.round((done / total) * 100);
  const categories = [...new Set(MY_READINESS.map(r => r.category))];

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <View style={s.topBar}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <Ionicons name="chevron-back" size={24} color="#e2e8f0" />
        </Pressable>
        <Text style={s.topTitle}>Readiness Assessment</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 32 }}>
        {/* Overall score */}
        <View style={s.card}>
          <Text style={s.sectionLabel}>MY READINESS</Text>
          <View style={s.scoreRow}>
            <View style={[s.scoreBubble, { borderColor: pct >= 70 ? '#10b981' : pct >= 40 ? '#f59e0b' : '#ef4444' }]}>
              <Text style={[s.scoreNum, { color: pct >= 70 ? '#10b981' : pct >= 40 ? '#f59e0b' : '#ef4444' }]}>{pct}%</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.scoreTitle}>{done} of {total} items complete</Text>
              <Text style={s.scoreMeta}>
                {pct >= 70 ? 'Looking good! Keep it up.' : pct >= 40 ? 'Making progress — keep going.' : 'Getting started — check items below.'}
              </Text>
            </View>
          </View>
        </View>

        {/* Checklist by category */}
        {categories.map(cat => (
          <View key={cat}>
            <Text style={s.catLabel}>{cat.toUpperCase()}</Text>
            <View style={s.card}>
              {MY_READINESS.filter(r => r.category === cat).map((item, i, arr) => (
                <Pressable key={item.id} style={[s.itemRow, i < arr.length - 1 && s.itemBorder]}>
                  <Ionicons
                    name={item.completed ? 'checkbox' : 'square-outline'}
                    size={22}
                    color={item.completed ? '#10b981' : '#64748b'}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={[s.itemLabel, item.completed && s.itemDone]}>{item.label}</Text>
                    {item.detail && <Text style={s.itemDetail}>{item.detail}</Text>}
                  </View>
                </Pressable>
              ))}
            </View>
          </View>
        ))}

        {/* Ward overview */}
        <View style={s.card}>
          <Text style={s.sectionLabel}>WARD OVERVIEW</Text>
          <Text style={s.wardName}>{WARD_READINESS.ward}</Text>
          <Text style={s.wardCount}>{WARD_READINESS.totalOperators} operators</Text>

          <View style={s.statsGrid}>
            {WARD_READINESS.stats.map(stat => (
              <View key={stat.label} style={s.statItem}>
                <View style={s.statBarBg}>
                  <View style={[
                    s.statBarFill,
                    { width: `${stat.pct}%`, backgroundColor: stat.pct >= 70 ? '#10b981' : stat.pct >= 40 ? '#f59e0b' : '#ef4444' }
                  ]} />
                </View>
                <View style={s.statLabelRow}>
                  <Text style={s.statLabel}>{stat.label}</Text>
                  <Text style={s.statValue}>{stat.pct}% ({stat.count})</Text>
                </View>
              </View>
            ))}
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
  card: { backgroundColor: '#111827', borderRadius: 12, padding: 16, borderWidth: 0.5, borderColor: '#374151' },
  sectionLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 1.5, color: '#64748b', marginBottom: 8 },
  scoreRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  scoreBubble: { width: 72, height: 72, borderRadius: 36, borderWidth: 3, justifyContent: 'center', alignItems: 'center' },
  scoreNum: { fontSize: 24, fontWeight: '800' },
  scoreTitle: { fontSize: 16, fontWeight: '600', color: '#e2e8f0' },
  scoreMeta: { fontSize: 12, color: '#94a3b8', marginTop: 4 },
  catLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 1.5, color: '#64748b', marginBottom: 8, paddingHorizontal: 4 },
  itemRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 },
  itemBorder: { borderBottomWidth: 0.5, borderBottomColor: '#374151' },
  itemLabel: { fontSize: 14, fontWeight: '500', color: '#e2e8f0' },
  itemDone: { color: '#94a3b8' },
  itemDetail: { fontSize: 11, color: '#64748b', marginTop: 2 },
  wardName: { fontSize: 16, fontWeight: '600', color: '#e2e8f0' },
  wardCount: { fontSize: 12, color: '#94a3b8', marginBottom: 12 },
  statsGrid: { gap: 10 },
  statItem: { gap: 4 },
  statBarBg: { height: 8, backgroundColor: '#1f2937', borderRadius: 4, overflow: 'hidden' },
  statBarFill: { height: '100%', borderRadius: 4 },
  statLabelRow: { flexDirection: 'row', justifyContent: 'space-between' },
  statLabel: { fontSize: 12, color: '#e2e8f0' },
  statValue: { fontSize: 12, color: '#94a3b8' },
});
