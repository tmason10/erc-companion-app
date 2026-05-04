import { View, Text, ScrollView, StyleSheet, Pressable, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { TRAINING_MODULES } from '../../lib/mock/training';
import { getQuestionsByModule } from '../../lib/mock/quiz-data';

export default function TrainingScreen() {
  const categories = [...new Set(TRAINING_MODULES.map(m => m.category))];
  const totalModules = TRAINING_MODULES.length;

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <View style={s.header}>
        <Text style={s.headerTitle}>Training</Text>
      </View>

      <ScrollView style={s.list} contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 24 }}>
        {/* Info badge */}
        <View style={s.infoBadge}>
          <Ionicons name="school" size={16} color="#93c5fd" />
          <View style={{ flex: 1 }}>
            <Text style={s.infoTitle}>FCC Technician License Prep</Text>
            <Text style={s.infoDesc}>
              {totalModules} modules with real FCC exam questions. Study the material, then prove it with quizzes.
            </Text>
          </View>
        </View>

        {/* Learning path */}
        <View style={s.pathCard}>
          <Text style={s.pathLabel}>LEARNING PATH</Text>
          <View style={s.pathRow}>
            <View style={s.pathStep}>
              <View style={[s.pathIcon, { backgroundColor: '#1e3a5f' }]}>
                <Ionicons name="book" size={16} color="#93c5fd" />
              </View>
              <Text style={s.pathStepText}>Read It</Text>
            </View>
            <Ionicons name="arrow-forward" size={14} color="#374151" />
            <View style={s.pathStep}>
              <View style={[s.pathIcon, { backgroundColor: 'rgba(245, 158, 11, 0.2)' }]}>
                <Ionicons name="help-circle" size={16} color="#f59e0b" />
              </View>
              <Text style={s.pathStepText}>Prove It</Text>
            </View>
            <Ionicons name="arrow-forward" size={14} color="#374151" />
            <View style={s.pathStep}>
              <View style={[s.pathIcon, { backgroundColor: 'rgba(16, 185, 129, 0.2)' }]}>
                <Ionicons name="checkmark-circle" size={16} color="#10b981" />
              </View>
              <Text style={s.pathStepText}>Pass</Text>
            </View>
          </View>
        </View>

        {/* Modules by category */}
        {categories.map(cat => (
          <View key={cat}>
            <Text style={s.catLabel}>{cat.toUpperCase()}</Text>
            {TRAINING_MODULES.filter(m => m.category === cat).map((mod, i) => {
              const questionCount = getQuestionsByModule(mod.id).length;
              return (
                <Link
                  key={mod.id}
                  href={{ pathname: '/training/[moduleId]', params: { moduleId: mod.id } }}
                  asChild
                >
                  <Pressable style={s.moduleCard}>
                    <View style={s.moduleHeader}>
                      <View style={s.moduleNum}>
                        <Text style={s.moduleNumText}>{mod.order}</Text>
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={s.moduleTitle}>{mod.title}</Text>
                        <View style={s.moduleMeta}>
                          <View style={s.metaBadge}>
                            <Ionicons name="book" size={10} color="#93c5fd" />
                            <Text style={s.metaText}>Study guide</Text>
                          </View>
                          <View style={s.metaBadge}>
                            <Ionicons name="help-circle" size={10} color="#f59e0b" />
                            <Text style={s.metaText}>{questionCount} questions</Text>
                          </View>
                        </View>
                      </View>
                      <Ionicons name="chevron-forward" size={16} color="#64748b" />
                    </View>
                  </Pressable>
                </Link>
              );
            })}
          </View>
        ))}

        {/* Practice Exam */}
        <Link href="/training/practice-exam" asChild>
          <Pressable style={s.examCard}>
            <View style={s.examIcon}>
              <Ionicons name="document-text" size={24} color="#f59e0b" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.examTitle}>Practice Exam</Text>
              <Text style={s.examDesc}>
                Simulate the real FCC Technician exam — 35 random questions, 35 min timer, 74% to pass
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#f59e0b" />
          </Pressable>
        </Link>

        {/* Video Resources */}
        <Pressable
          style={s.videoCard}
          onPress={() => Linking.openURL('https://youtube.com/playlist?list=PLZ_9BZQ8gpzgD2MrrppY5XVqtuHh5eNZz&si=vmFOwwXlhE5K6L3h')}
        >
          <View style={s.videoIcon}>
            <Ionicons name="logo-youtube" size={24} color="#ef4444" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.videoTitle}>Video Training Series</Text>
            <Text style={s.videoDesc}>
              YouTube playlist with supplemental training videos used by SW Texas regional emergency comms teams
            </Text>
          </View>
          <Ionicons name="open-outline" size={16} color="#ef4444" />
        </Pressable>

        {/* Footer tip */}
        <View style={s.tipCard}>
          <Ionicons name="information-circle" size={14} color="#64748b" />
          <Text style={s.tipText}>
            Questions sourced from the public domain FCC Element 2 question pool (2022-2026). The real Technician exam is 35 questions — 26 correct to pass.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0a0f1a' },
  header: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 4 },
  headerTitle: { fontSize: 22, fontWeight: '800', color: '#e2e8f0' },
  list: { flex: 1 },
  infoBadge: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, backgroundColor: '#1e3a5f22', borderRadius: 12, padding: 14, borderWidth: 0.5, borderColor: '#1e3a5f55' },
  infoTitle: { fontSize: 14, fontWeight: '700', color: '#93c5fd', marginBottom: 4 },
  infoDesc: { fontSize: 12, color: '#94a3b8', lineHeight: 18 },
  pathCard: { backgroundColor: '#111827', borderRadius: 12, padding: 16, borderWidth: 0.5, borderColor: '#374151' },
  pathLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 1.5, color: '#64748b', marginBottom: 12 },
  pathRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12 },
  pathStep: { alignItems: 'center', gap: 6 },
  pathIcon: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  pathStepText: { fontSize: 11, fontWeight: '600', color: '#94a3b8' },
  catLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 1.5, color: '#64748b', marginTop: 8, marginBottom: 8, paddingHorizontal: 4 },
  moduleCard: { backgroundColor: '#111827', borderRadius: 12, borderWidth: 0.5, borderColor: '#374151', marginBottom: 8 },
  moduleHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16 },
  moduleNum: { width: 32, height: 32, borderRadius: 8, backgroundColor: '#1e3a5f', justifyContent: 'center', alignItems: 'center' },
  moduleNumText: { fontSize: 14, fontWeight: '800', color: '#93c5fd' },
  moduleTitle: { fontSize: 14, fontWeight: '600', color: '#e2e8f0' },
  moduleMeta: { flexDirection: 'row', gap: 10, marginTop: 4 },
  metaBadge: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 11, color: '#64748b' },
  examCard: { backgroundColor: 'rgba(245, 158, 11, 0.08)', borderRadius: 12, borderWidth: 1, borderColor: 'rgba(245, 158, 11, 0.3)', padding: 16, flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 8 },
  examIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(245, 158, 11, 0.15)', justifyContent: 'center', alignItems: 'center' },
  examTitle: { fontSize: 15, fontWeight: '700', color: '#f59e0b', marginBottom: 4 },
  examDesc: { fontSize: 12, color: '#94a3b8', lineHeight: 17 },
  videoCard: { backgroundColor: 'rgba(239, 68, 68, 0.08)', borderRadius: 12, borderWidth: 1, borderColor: 'rgba(239, 68, 68, 0.3)', padding: 16, flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 8 },
  videoIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(239, 68, 68, 0.15)', justifyContent: 'center', alignItems: 'center' },
  videoTitle: { fontSize: 15, fontWeight: '700', color: '#ef4444', marginBottom: 4 },
  videoDesc: { fontSize: 12, color: '#94a3b8', lineHeight: 17 },
  tipCard: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, padding: 12 },
  tipText: { flex: 1, fontSize: 11, color: '#64748b', lineHeight: 16 },
});
