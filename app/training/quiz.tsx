import { useState, useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { getQuiz } from '../../lib/mock/quiz-data';
import { TRAINING_MODULES } from '../../lib/mock/training';

type QuizState = 'answering' | 'feedback' | 'results';

export default function QuizScreen() {
  const { moduleId } = useLocalSearchParams<{ moduleId: string }>();
  const mod = TRAINING_MODULES.find(m => m.id === moduleId);

  const questions = useMemo(() => getQuiz(moduleId, 10), [moduleId]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [state, setState] = useState<QuizState>('answering');
  const [scores, setScores] = useState<boolean[]>([]);

  const question = questions[currentIndex];
  const totalQuestions = questions.length;
  const correctCount = scores.filter(Boolean).length;
  const passingScore = Math.ceil(totalQuestions * 0.7);

  function handleSelect(index: number) {
    if (state !== 'answering') return;
    setSelectedAnswer(index);
  }

  function handleSubmit() {
    if (selectedAnswer === null) return;
    const isCorrect = selectedAnswer === question.correctAnswer;
    setScores(prev => [...prev, isCorrect]);
    setState('feedback');
  }

  function handleNext() {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setState('answering');
    } else {
      setState('results');
    }
  }

  function handleRetry() {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setState('answering');
    setScores([]);
  }

  // ── Results Screen ──
  if (state === 'results') {
    const pct = Math.round((correctCount / totalQuestions) * 100);
    const passed = correctCount >= passingScore;

    return (
      <SafeAreaView style={s.safe} edges={['top']}>
        <ScrollView contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 40 }}>
          <View style={s.resultsCard}>
            <View style={[s.scoreBubble, { backgroundColor: passed ? '#059669' : '#dc2626' }]}>
              <Text style={s.scoreNumber}>{pct}%</Text>
            </View>
            <Text style={s.resultsTitle}>{passed ? 'Passed!' : 'Not Yet'}</Text>
            <Text style={s.resultsSubtitle}>
              {correctCount} of {totalQuestions} correct
            </Text>
            <Text style={s.resultsDesc}>
              {passed
                ? 'Great work! You\'ve demonstrated understanding of this material.'
                : `You need ${passingScore} correct (70%) to pass. Review the study material and try again.`
              }
            </Text>
          </View>

          {/* Score breakdown */}
          <View style={s.card}>
            <Text style={s.breakdownLabel}>QUESTION BREAKDOWN</Text>
            <View style={s.dotGrid}>
              {scores.map((correct, i) => (
                <View
                  key={i}
                  style={[s.scoreDot, { backgroundColor: correct ? '#10b981' : '#ef4444' }]}
                >
                  <Text style={s.scoreDotText}>{i + 1}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Actions */}
          <Pressable style={s.retryBtn} onPress={handleRetry}>
            <Ionicons name="refresh" size={18} color="#fff" />
            <Text style={s.retryText}>Try Again (New Questions)</Text>
          </Pressable>

          <Pressable style={s.backToModuleBtn} onPress={() => router.back()}>
            <Text style={s.backToModuleText}>Back to Module</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // ── Quiz Screen ──
  const progressPct = ((currentIndex) / totalQuestions) * 100;

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      {/* Header */}
      <View style={s.topBar}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <Ionicons name="close" size={24} color="#e2e8f0" />
        </Pressable>
        <Text style={s.topTitle}>{mod?.title || 'Quiz'}</Text>
        <Text style={s.questionCounter}>{currentIndex + 1}/{totalQuestions}</Text>
      </View>

      {/* Progress bar */}
      <View style={s.progressBar}>
        <View style={[s.progressFill, { width: `${progressPct}%` }]} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 40 }}>
        {/* Question */}
        <View style={s.questionCard}>
          {question.fccRef && (
            <Text style={s.fccRef}>FCC Ref: {question.fccRef}</Text>
          )}
          <Text style={s.questionText}>{question.question}</Text>
        </View>

        {/* Answer choices */}
        {question.choices.map((choice, i) => {
          const letter = String.fromCharCode(65 + i); // A, B, C, D
          const isSelected = selectedAnswer === i;
          const isCorrect = i === question.correctAnswer;

          let choiceStyle = s.choiceDefault;
          let letterStyle = s.choiceLetterDefault;
          if (state === 'feedback') {
            if (isCorrect) {
              choiceStyle = s.choiceCorrect;
              letterStyle = s.choiceLetterCorrect;
            } else if (isSelected && !isCorrect) {
              choiceStyle = s.choiceWrong;
              letterStyle = s.choiceLetterWrong;
            }
          } else if (isSelected) {
            choiceStyle = s.choiceSelected;
            letterStyle = s.choiceLetterSelected;
          }

          return (
            <Pressable
              key={i}
              style={[s.choiceBtn, choiceStyle]}
              onPress={() => handleSelect(i)}
              disabled={state === 'feedback'}
            >
              <View style={[s.choiceLetter, letterStyle]}>
                {state === 'feedback' && isCorrect ? (
                  <Ionicons name="checkmark" size={14} color="#fff" />
                ) : state === 'feedback' && isSelected && !isCorrect ? (
                  <Ionicons name="close" size={14} color="#fff" />
                ) : (
                  <Text style={s.choiceLetterText}>{letter}</Text>
                )}
              </View>
              <Text style={s.choiceText}>{choice}</Text>
            </Pressable>
          );
        })}

        {/* Feedback / explanation */}
        {state === 'feedback' && question.explanation && (
          <View style={s.explanationCard}>
            <View style={s.explanationHeader}>
              <Ionicons
                name={selectedAnswer === question.correctAnswer ? 'checkmark-circle' : 'information-circle'}
                size={18}
                color={selectedAnswer === question.correctAnswer ? '#10b981' : '#f59e0b'}
              />
              <Text style={[s.explanationTitle, {
                color: selectedAnswer === question.correctAnswer ? '#10b981' : '#f59e0b'
              }]}>
                {selectedAnswer === question.correctAnswer ? 'Correct!' : 'Not quite'}
              </Text>
            </View>
            <Text style={s.explanationText}>{question.explanation}</Text>
          </View>
        )}

        {/* Action button */}
        {state === 'answering' ? (
          <Pressable
            style={[s.submitBtn, selectedAnswer === null && s.submitBtnDisabled]}
            onPress={handleSubmit}
            disabled={selectedAnswer === null}
          >
            <Text style={s.submitText}>Check Answer</Text>
          </Pressable>
        ) : (
          <Pressable style={s.nextBtn} onPress={handleNext}>
            <Text style={s.nextText}>
              {currentIndex < totalQuestions - 1 ? 'Next Question' : 'See Results'}
            </Text>
            <Ionicons name="arrow-forward" size={18} color="#fff" />
          </Pressable>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0a0f1a' },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12, paddingVertical: 8 },
  backBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  topTitle: { fontSize: 14, fontWeight: '600', color: '#94a3b8', flex: 1, textAlign: 'center' },
  questionCounter: { fontSize: 14, fontWeight: '700', color: '#e2e8f0', width: 40, textAlign: 'right' },
  progressBar: { height: 4, backgroundColor: '#1f2937', marginHorizontal: 16 },
  progressFill: { height: '100%', backgroundColor: '#2d5a8e', borderRadius: 2 },
  questionCard: { backgroundColor: '#111827', borderRadius: 12, padding: 20, borderWidth: 0.5, borderColor: '#374151' },
  fccRef: { fontSize: 10, fontWeight: '600', color: '#64748b', letterSpacing: 0.5, marginBottom: 8 },
  questionText: { fontSize: 17, fontWeight: '600', color: '#e2e8f0', lineHeight: 26 },
  choiceBtn: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 12, borderWidth: 1.5 },
  choiceDefault: { backgroundColor: '#111827', borderColor: '#374151' },
  choiceSelected: { backgroundColor: '#1e3a5f22', borderColor: '#2d5a8e' },
  choiceCorrect: { backgroundColor: 'rgba(16, 185, 129, 0.1)', borderColor: '#10b981' },
  choiceWrong: { backgroundColor: 'rgba(239, 68, 68, 0.1)', borderColor: '#ef4444' },
  choiceLetter: { width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  choiceLetterDefault: { backgroundColor: '#1f2937' },
  choiceLetterSelected: { backgroundColor: '#2d5a8e' },
  choiceLetterCorrect: { backgroundColor: '#10b981' },
  choiceLetterWrong: { backgroundColor: '#ef4444' },
  choiceLetterText: { fontSize: 12, fontWeight: '700', color: '#94a3b8' },
  choiceText: { flex: 1, fontSize: 15, color: '#e2e8f0', lineHeight: 22 },
  explanationCard: { backgroundColor: 'rgba(120, 53, 15, 0.2)', borderRadius: 12, padding: 16, borderWidth: 0.5, borderColor: '#92400e44' },
  explanationHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  explanationTitle: { fontSize: 14, fontWeight: '700' },
  explanationText: { fontSize: 13, color: '#d1d5db', lineHeight: 20 },
  submitBtn: { backgroundColor: '#2d5a8e', borderRadius: 12, padding: 16, alignItems: 'center' },
  submitBtnDisabled: { opacity: 0.4 },
  submitText: { fontSize: 16, fontWeight: '700', color: '#fff' },
  nextBtn: { backgroundColor: '#2d5a8e', borderRadius: 12, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  nextText: { fontSize: 16, fontWeight: '700', color: '#fff' },
  // Results
  resultsCard: { backgroundColor: '#111827', borderRadius: 16, padding: 32, borderWidth: 0.5, borderColor: '#374151', alignItems: 'center' },
  scoreBubble: { width: 100, height: 100, borderRadius: 50, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  scoreNumber: { fontSize: 32, fontWeight: '800', color: '#fff' },
  resultsTitle: { fontSize: 24, fontWeight: '800', color: '#e2e8f0', marginBottom: 4 },
  resultsSubtitle: { fontSize: 16, color: '#94a3b8', marginBottom: 12 },
  resultsDesc: { fontSize: 14, color: '#94a3b8', textAlign: 'center', lineHeight: 22 },
  card: { backgroundColor: '#111827', borderRadius: 12, padding: 16, borderWidth: 0.5, borderColor: '#374151' },
  breakdownLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 1.5, color: '#64748b', marginBottom: 12 },
  dotGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  scoreDot: { width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  scoreDotText: { fontSize: 12, fontWeight: '700', color: '#fff' },
  retryBtn: { backgroundColor: '#2d5a8e', borderRadius: 12, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  retryText: { fontSize: 15, fontWeight: '700', color: '#fff' },
  backToModuleBtn: { backgroundColor: '#1f2937', borderRadius: 12, padding: 14, alignItems: 'center', borderWidth: 0.5, borderColor: '#374151' },
  backToModuleText: { fontSize: 14, fontWeight: '600', color: '#94a3b8' },
});
