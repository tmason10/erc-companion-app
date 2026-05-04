import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { TRAINING_MODULES } from '../../lib/mock/training';
import { getLessonsByModule } from '../../lib/mock/lessons';
import { getQuestionsByModule } from '../../lib/mock/quiz-data';

export default function ModuleDetailScreen() {
  const { moduleId } = useLocalSearchParams<{ moduleId: string }>();
  const mod = TRAINING_MODULES.find(m => m.id === moduleId);
  const lessons = getLessonsByModule(moduleId);
  const questions = getQuestionsByModule(moduleId);

  if (!mod) {
    return (
      <SafeAreaView style={s.safe} edges={['top']}>
        <Text style={{ color: '#fff', padding: 20 }}>Module not found</Text>
      </SafeAreaView>
    );
  }

  // For demo purposes, quiz is always accessible
  // In production, this would check lesson completion state
  const allLessonsDone = false; // Will be state-driven later

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <View style={s.topBar}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <Ionicons name="chevron-back" size={24} color="#e2e8f0" />
        </Pressable>
        <Text style={s.topTitle} numberOfLines={1}>{mod.title}</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 32 }}>
        {/* Module info */}
        <View style={s.card}>
          <View style={s.badgeRow}>
            <View style={s.categoryBadge}>
              <Text style={s.categoryText}>{mod.category.toUpperCase()}</Text>
            </View>
          </View>
          <Text style={s.moduleTitle}>{mod.title}</Text>
          <Text style={s.moduleDesc}>
            Work through each section below. Each section teaches concepts with checkpoint questions along the way. Complete all sections to unlock the full module quiz.
          </Text>
        </View>

        {/* Learning path visual */}
        <View style={s.pathCard}>
          <View style={s.pathStep}>
            <View style={[s.pathDot, { backgroundColor: '#2d5a8e' }]} />
            <Text style={s.pathText}>Learn each section (content + checkpoints)</Text>
          </View>
          <View style={s.pathLine} />
          <View style={s.pathStep}>
            <View style={[s.pathDot, { backgroundColor: '#f59e0b' }]} />
            <Text style={s.pathText}>Complete all sections</Text>
          </View>
          <View style={s.pathLine} />
          <View style={s.pathStep}>
            <View style={[s.pathDot, { backgroundColor: '#10b981' }]} />
            <Text style={s.pathText}>Take the full module quiz (70% to pass)</Text>
          </View>
        </View>

        {/* Sections */}
        <Text style={s.sectionLabel}>SECTIONS</Text>

        {lessons.map((lesson, i) => {
          const contentCount = lesson.slides.filter(sl => sl.type === 'content').length;
          const checkpointCount = lesson.slides.filter(sl => sl.type === 'checkpoint').length;

          return (
            <Pressable
              key={lesson.id}
              style={s.lessonCard}
              onPress={() => router.push({ pathname: '/training/lesson', params: { lessonId: lesson.id } })}
            >
              <View style={s.lessonRow}>
                <View style={s.lessonNum}>
                  <Text style={s.lessonNumText}>{i + 1}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={s.lessonTitle}>{lesson.title}</Text>
                  <View style={s.lessonMeta}>
                    <View style={s.metaItem}>
                      <Ionicons name="book" size={11} color="#93c5fd" />
                      <Text style={s.metaText}>{contentCount} cards</Text>
                    </View>
                    <View style={s.metaItem}>
                      <Ionicons name="help-circle" size={11} color="#f59e0b" />
                      <Text style={s.metaText}>{checkpointCount} checkpoints</Text>
                    </View>
                  </View>
                </View>
                <Ionicons name="play-circle" size={28} color="#2d5a8e" />
              </View>
            </Pressable>
          );
        })}

        {/* Full Module Quiz */}
        <Text style={[s.sectionLabel, { marginTop: 8 }]}>MODULE QUIZ</Text>

        <Pressable
          style={s.quizCard}
          onPress={() => router.push({ pathname: '/training/quiz', params: { moduleId } })}
        >
          <View style={s.lessonRow}>
            <View style={[s.lessonNum, { backgroundColor: 'rgba(245, 158, 11, 0.2)' }]}>
              <Ionicons name="trophy" size={18} color="#f59e0b" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.quizTitle}>Full Module Quiz</Text>
              <Text style={s.quizMeta}>
                {Math.min(10, questions.length)} questions from all sections · 70% to pass
              </Text>
            </View>
            <View style={s.startBadge}>
              <Text style={s.startText}>START</Text>
            </View>
          </View>
        </Pressable>

        {/* Tip */}
        <View style={s.tipCard}>
          <Ionicons name="bulb" size={16} color="#f59e0b" />
          <Text style={s.tipText}>
            Tip: Work through each section first. The checkpoint questions help you identify what you need to review before the full quiz.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0a0f1a' },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8, paddingVertical: 8 },
  backBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  topTitle: { fontSize: 16, fontWeight: '600', color: '#e2e8f0', flex: 1, textAlign: 'center' },
  card: { backgroundColor: '#111827', borderRadius: 12, padding: 16, borderWidth: 0.5, borderColor: '#374151' },
  badgeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  categoryBadge: { backgroundColor: '#1e3a5f', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 6 },
  categoryText: { fontSize: 10, fontWeight: '700', letterSpacing: 1, color: '#93c5fd' },
  moduleTitle: { fontSize: 18, fontWeight: '700', color: '#e2e8f0', marginBottom: 6 },
  moduleDesc: { fontSize: 13, color: '#94a3b8', lineHeight: 20 },

  pathCard: { backgroundColor: '#111827', borderRadius: 12, padding: 16, borderWidth: 0.5, borderColor: '#374151' },
  pathStep: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  pathDot: { width: 12, height: 12, borderRadius: 6 },
  pathLine: { width: 2, height: 16, backgroundColor: '#374151', marginLeft: 5 },
  pathText: { fontSize: 13, color: '#d1d5db' },

  sectionLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 1.5, color: '#64748b', paddingHorizontal: 4 },

  lessonCard: { backgroundColor: '#111827', borderRadius: 12, borderWidth: 0.5, borderColor: '#374151' },
  lessonRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16 },
  lessonNum: { width: 36, height: 36, borderRadius: 10, backgroundColor: '#1e3a5f', justifyContent: 'center', alignItems: 'center' },
  lessonNumText: { fontSize: 16, fontWeight: '800', color: '#93c5fd' },
  lessonTitle: { fontSize: 15, fontWeight: '600', color: '#e2e8f0' },
  lessonMeta: { flexDirection: 'row', gap: 12, marginTop: 4 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 11, color: '#64748b' },

  quizCard: { backgroundColor: '#111827', borderRadius: 12, borderWidth: 1, borderColor: '#f59e0b33' },
  quizTitle: { fontSize: 15, fontWeight: '700', color: '#f59e0b' },
  quizMeta: { fontSize: 12, color: '#94a3b8', marginTop: 2 },
  startBadge: { backgroundColor: '#f59e0b', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 8 },
  startText: { fontSize: 12, fontWeight: '800', color: '#0a0f1a', letterSpacing: 1 },

  tipCard: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, backgroundColor: 'rgba(120, 53, 15, 0.2)', borderRadius: 10, padding: 12, borderWidth: 0.5, borderColor: '#92400e44' },
  tipText: { flex: 1, fontSize: 12, color: '#94a3b8', lineHeight: 18 },
});
