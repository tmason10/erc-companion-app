import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { STUDY_SECTIONS } from '../../lib/mock/study-content';

export default function StudyScreen() {
  const { sectionId } = useLocalSearchParams<{ sectionId: string }>();
  const section = STUDY_SECTIONS.find(s => s.id === sectionId);

  if (!section) {
    return (
      <SafeAreaView style={s.safe} edges={['top']}>
        <Text style={{ color: '#fff', padding: 20 }}>Section not found</Text>
      </SafeAreaView>
    );
  }

  // Split content into paragraphs for rendering
  const paragraphs = section.content.split('\n\n').filter(p => p.trim());

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <View style={s.topBar}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <Ionicons name="chevron-back" size={24} color="#e2e8f0" />
        </Pressable>
        <Text style={s.topTitle} numberOfLines={1}>{section.title}</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 40 }}>
        {/* Offline badge */}
        <View style={s.offlineBadge}>
          <Ionicons name="cloud-offline" size={14} color="#10b981" />
          <Text style={s.offlineText}>Available offline</Text>
        </View>

        {/* Content */}
        <View style={s.card}>
          {paragraphs.map((para, i) => {
            const trimmed = para.trim();

            // Section headers (ALL CAPS lines)
            if (/^[A-Z][A-Z &/()]+$/.test(trimmed.split('\n')[0]) && trimmed.split('\n')[0].length < 60) {
              const lines = trimmed.split('\n');
              const header = lines[0];
              const rest = lines.slice(1).join('\n').trim();
              return (
                <View key={i} style={s.sectionBlock}>
                  <Text style={s.sectionHeader}>{header}</Text>
                  {rest ? <Text style={s.bodyText}>{rest}</Text> : null}
                </View>
              );
            }

            // Bullet points
            if (trimmed.includes('\n•') || trimmed.startsWith('•')) {
              const lines = trimmed.split('\n');
              return (
                <View key={i} style={s.bulletBlock}>
                  {lines.map((line, j) => {
                    const isBullet = line.trim().startsWith('•');
                    if (isBullet) {
                      const text = line.trim().replace(/^•\s*/, '');
                      // Sub-bullets (lines starting with spaces + -)
                      return (
                        <View key={j} style={s.bulletRow}>
                          <Text style={s.bullet}>{'  \u2022'}</Text>
                          <Text style={s.bulletText}>{text}</Text>
                        </View>
                      );
                    }
                    return <Text key={j} style={s.bodyText}>{line}</Text>;
                  })}
                </View>
              );
            }

            // Regular paragraph
            return <Text key={i} style={s.bodyText}>{trimmed}</Text>;
          })}
        </View>

        {/* Key Points */}
        <View style={s.keyCard}>
          <View style={s.keyHeader}>
            <Ionicons name="key" size={16} color="#f59e0b" />
            <Text style={s.keyTitle}>KEY POINTS TO REMEMBER</Text>
          </View>
          {section.keyPoints.map((point, i) => (
            <View key={i} style={s.keyRow}>
              <Ionicons name="checkmark-circle" size={16} color="#10b981" />
              <Text style={s.keyText}>{point}</Text>
            </View>
          ))}
        </View>

        {/* Ready for quiz prompt */}
        <Pressable
          style={s.quizPrompt}
          onPress={() => router.push({ pathname: '/training/quiz', params: { moduleId: section.moduleId } })}
        >
          <Ionicons name="help-circle" size={20} color="#f59e0b" />
          <View style={{ flex: 1 }}>
            <Text style={s.quizPromptTitle}>Ready to test your knowledge?</Text>
            <Text style={s.quizPromptDesc}>Take the practice quiz for this section</Text>
          </View>
          <Ionicons name="arrow-forward" size={18} color="#f59e0b" />
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0a0f1a' },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8, paddingVertical: 8 },
  backBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  topTitle: { fontSize: 16, fontWeight: '600', color: '#e2e8f0', flex: 1, textAlign: 'center' },
  offlineBadge: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: 'rgba(6, 78, 59, 0.3)', borderRadius: 10, padding: 10, borderWidth: 0.5, borderColor: 'rgba(21, 128, 61, 0.4)' },
  offlineText: { fontSize: 12, color: '#10b981', fontWeight: '500' },
  card: { backgroundColor: '#111827', borderRadius: 12, padding: 20, borderWidth: 0.5, borderColor: '#374151' },
  sectionBlock: { marginTop: 16, marginBottom: 4 },
  sectionHeader: { fontSize: 13, fontWeight: '800', letterSpacing: 1, color: '#93c5fd', marginBottom: 8 },
  bodyText: { fontSize: 14, color: '#d1d5db', lineHeight: 22, marginBottom: 8 },
  bulletBlock: { marginBottom: 4 },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 6, marginBottom: 4, paddingLeft: 4 },
  bullet: { fontSize: 14, color: '#93c5fd', lineHeight: 22 },
  bulletText: { flex: 1, fontSize: 14, color: '#d1d5db', lineHeight: 22 },
  keyCard: { backgroundColor: '#111827', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#f59e0b33' },
  keyHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  keyTitle: { fontSize: 11, fontWeight: '800', letterSpacing: 1, color: '#f59e0b' },
  keyRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 8 },
  keyText: { flex: 1, fontSize: 13, color: '#e2e8f0', lineHeight: 20 },
  quizPrompt: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: 'rgba(120, 53, 15, 0.25)', borderRadius: 12, padding: 16, borderWidth: 0.5, borderColor: '#92400e66' },
  quizPromptTitle: { fontSize: 14, fontWeight: '600', color: '#f59e0b' },
  quizPromptDesc: { fontSize: 12, color: '#94a3b8', marginTop: 2 },
});
