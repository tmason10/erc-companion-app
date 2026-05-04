import { useState, useMemo, useEffect, useRef } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { FCC_QUESTIONS } from '../../lib/mock/quiz-data';
import { TRAINING_MODULES } from '../../lib/mock/training';

type ExamState = 'intro' | 'answering' | 'feedback' | 'results';

const EXAM_QUESTIONS = 35;
const PASSING_CORRECT = 26;
const TIME_LIMIT_SECONDS = 35 * 60; // 35 minutes

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function PracticeExamScreen() {
  // Pull 35 random questions from ALL modules
  const questions = useMemo(() => {
    const shuffled = [...FCC_QUESTIONS].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, EXAM_QUESTIONS);
  }, []);

  const [examState, setExamState] = useState<ExamState>('intro');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(EXAM_QUESTIONS).fill(null));
  const [scores, setScores] = useState<boolean[]>([]);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT_SECONDS);
  const [timerActive, setTimerActive] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Timer
  useEffect(() => {
    if (timerActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            // Time's up — auto-submit
            setTimerActive(false);
            finishExam();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timerActive]);

  const question = questions[currentIndex];
  const correctCount = scores.filter(Boolean).length;
  const timeWarning = timeLeft < 300; // < 5 min
  const timeCritical = timeLeft < 60; // < 1 min

  function startExam() {
    setExamState('answering');
    setTimerActive(true);
  }

  function handleSelect(index: number) {
    if (examState !== 'answering') return;
    setSelectedAnswer(index);
  }

  function handleSubmitAnswer() {
    if (selectedAnswer === null) return;
    const isCorrect = selectedAnswer === question.correctAnswer;
    const newAnswers = [...answers];
    newAnswers[currentIndex] = selectedAnswer;
    setAnswers(newAnswers);
    setScores(prev => [...prev, isCorrect]);
    setExamState('feedback');
  }

  function handleNext() {
    if (currentIndex < EXAM_QUESTIONS - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setExamState('answering');
    } else {
      finishExam();
    }
  }

  function finishExam() {
    setTimerActive(false);
    if (timerRef.current) clearInterval(timerRef.current);
    setExamState('results');
  }

  function handleRetry() {
    // Full reset with new questions
    const shuffled = [...FCC_QUESTIONS].sort(() => Math.random() - 0.5);
    const newQuestions = shuffled.slice(0, EXAM_QUESTIONS);
    // Can't reassign useMemo, so we just reload
    router.replace('/training/practice-exam');
  }

  // Get per-module breakdown for results
  function getModuleBreakdown() {
    const breakdown: Record<string, { correct: number; total: number; title: string }> = {};
    questions.forEach((q, i) => {
      if (!breakdown[q.moduleId]) {
        const mod = TRAINING_MODULES.find(m => m.id === q.moduleId);
        breakdown[q.moduleId] = { correct: 0, total: 0, title: mod?.title || q.moduleId };
      }
      breakdown[q.moduleId].total++;
      if (scores[i]) breakdown[q.moduleId].correct++;
    });
    return Object.entries(breakdown).sort((a, b) => {
      const pctA = a[1].total > 0 ? a[1].correct / a[1].total : 0;
      const pctB = b[1].total > 0 ? b[1].correct / b[1].total : 0;
      return pctA - pctB; // Weakest first
    });
  }

  // ── Intro Screen ──
  if (examState === 'intro') {
    return (
      <SafeAreaView style={s.safe} edges={['top']}>
        <View style={s.topBar}>
          <Pressable onPress={() => router.back()} style={s.backBtn}>
            <Ionicons name="close" size={24} color="#e2e8f0" />
          </Pressable>
          <Text style={s.topTitle}>Practice Exam</Text>
          <View style={{ width: 40 }} />
        </View>
        <ScrollView contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 40 }}>
          <View style={s.introCard}>
            <View style={s.introIcon}>
              <Ionicons name="document-text" size={40} color="#f59e0b" />
            </View>
            <Text style={s.introTitle}>FCC Technician Exam Simulator</Text>
            <Text style={s.introDesc}>
              This simulates the real FCC Technician License exam. Questions are randomly selected from all modules, just like the real test.
            </Text>
          </View>

          <View style={s.rulesCard}>
            <Text style={s.rulesLabel}>EXAM RULES</Text>
            <View style={s.ruleRow}>
              <Ionicons name="help-circle" size={18} color="#93c5fd" />
              <Text style={s.ruleText}>35 questions from all subelements</Text>
            </View>
            <View style={s.ruleRow}>
              <Ionicons name="timer" size={18} color="#f59e0b" />
              <Text style={s.ruleText}>35 minute time limit</Text>
            </View>
            <View style={s.ruleRow}>
              <Ionicons name="checkmark-circle" size={18} color="#10b981" />
              <Text style={s.ruleText}>26 correct to pass (74%)</Text>
            </View>
            <View style={s.ruleRow}>
              <Ionicons name="shuffle" size={18} color="#a78bfa" />
              <Text style={s.ruleText}>Questions randomized each attempt</Text>
            </View>
          </View>

          <Pressable style={s.startBtn} onPress={startExam}>
            <Ionicons name="play" size={20} color="#fff" />
            <Text style={s.startText}>Begin Exam</Text>
          </Pressable>

          <Pressable style={s.cancelBtn} onPress={() => router.back()}>
            <Text style={s.cancelText}>Go Back</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // ── Results Screen ──
  if (examState === 'results') {
    const answeredCount = scores.length;
    const pct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
    const passed = correctCount >= PASSING_CORRECT;
    const timeUsed = TIME_LIMIT_SECONDS - timeLeft;
    const moduleBreakdown = getModuleBreakdown();

    return (
      <SafeAreaView style={s.safe} edges={['top']}>
        <ScrollView contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 40 }}>
          {/* Main score */}
          <View style={s.resultsCard}>
            <View style={[s.scoreBubble, { backgroundColor: passed ? '#059669' : '#dc2626' }]}>
              <Text style={s.scoreNumber}>{pct}%</Text>
            </View>
            <Text style={s.resultsTitle}>{passed ? 'You Passed!' : 'Not Yet'}</Text>
            <Text style={s.resultsSubtitle}>
              {correctCount} of {answeredCount} correct
            </Text>
            {passed ? (
              <Text style={s.resultsDesc}>
                Congratulations! You scored above the 74% threshold. You're ready for the real exam.
              </Text>
            ) : (
              <Text style={s.resultsDesc}>
                You need {PASSING_CORRECT} correct (74%) to pass. Review the weak areas below and try again.
              </Text>
            )}
            <View style={s.timeUsedBadge}>
              <Ionicons name="timer-outline" size={14} color="#94a3b8" />
              <Text style={s.timeUsedText}>Time used: {formatTime(timeUsed)} of 35:00</Text>
            </View>
          </View>

          {/* Module breakdown */}
          <View style={s.card}>
            <Text style={s.breakdownLabel}>PERFORMANCE BY TOPIC</Text>
            <Text style={s.breakdownHint}>Weakest areas shown first</Text>
            {moduleBreakdown.map(([moduleId, data]) => {
              const modPct = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
              const isWeak = modPct < 70;
              return (
                <View key={moduleId} style={s.moduleRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={s.moduleRowTitle}>{data.title}</Text>
                    <Text style={s.moduleRowScore}>
                      {data.correct}/{data.total} correct
                    </Text>
                  </View>
                  <View style={[s.modulePctBadge, { backgroundColor: isWeak ? 'rgba(239, 68, 68, 0.15)' : 'rgba(16, 185, 129, 0.15)' }]}>
                    <Text style={[s.modulePctText, { color: isWeak ? '#ef4444' : '#10b981' }]}>
                      {modPct}%
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>

          {/* Question breakdown dots */}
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
            <Text style={s.retryText}>Take Another Exam</Text>
          </Pressable>

          <Pressable style={s.cancelBtn} onPress={() => router.back()}>
            <Text style={s.cancelText}>Back to Training</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // ── Exam Question Screen ──
  const progressPct = ((currentIndex) / EXAM_QUESTIONS) * 100;

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      {/* Header with timer */}
      <View style={s.topBar}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <Ionicons name="close" size={24} color="#e2e8f0" />
        </Pressable>
        <View style={s.timerContainer}>
          <Ionicons
            name="timer"
            size={16}
            color={timeCritical ? '#ef4444' : timeWarning ? '#f59e0b' : '#94a3b8'}
          />
          <Text style={[
            s.timerText,
            timeWarning && { color: '#f59e0b' },
            timeCritical && { color: '#ef4444' },
          ]}>
            {formatTime(timeLeft)}
          </Text>
        </View>
        <Text style={s.questionCounter}>{currentIndex + 1}/{EXAM_QUESTIONS}</Text>
      </View>

      {/* Progress bar */}
      <View style={s.progressBar}>
        <View style={[s.progressFill, { width: `${progressPct}%` }]} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 40 }}>
        {/* Exam badge */}
        <View style={s.examBadge}>
          <Ionicons name="document-text" size={12} color="#f59e0b" />
          <Text style={s.examBadgeText}>PRACTICE EXAM</Text>
        </View>

        {/* Question */}
        <View style={s.questionCard}>
          {question.fccRef && (
            <Text style={s.fccRef}>FCC Ref: {question.fccRef}</Text>
          )}
          <Text style={s.questionText}>{question.question}</Text>
        </View>

        {/* Answer choices */}
        {question.choices.map((choice, i) => {
          const letter = String.fromCharCode(65 + i);
          const isSelected = selectedAnswer === i;
          const isCorrect = i === question.correctAnswer;

          let choiceStyle = s.choiceDefault;
          let letterStyle = s.choiceLetterDefault;
          if (examState === 'feedback') {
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
              disabled={examState === 'feedback'}
            >
              <View style={[s.choiceLetter, letterStyle]}>
                {examState === 'feedback' && isCorrect ? (
                  <Ionicons name="checkmark" size={14} color="#fff" />
                ) : examState === 'feedback' && isSelected && !isCorrect ? (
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
        {examState === 'feedback' && question.explanation && (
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
        {examState === 'answering' ? (
          <Pressable
            style={[s.submitBtn, selectedAnswer === null && s.submitBtnDisabled]}
            onPress={handleSubmitAnswer}
            disabled={selectedAnswer === null}
          >
            <Text style={s.submitText}>Check Answer</Text>
          </Pressable>
        ) : (
          <Pressable style={s.nextBtn} onPress={handleNext}>
            <Text style={s.nextText}>
              {currentIndex < EXAM_QUESTIONS - 1 ? 'Next Question' : 'Finish Exam'}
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
  timerContainer: { flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1, justifyContent: 'center' },
  timerText: { fontSize: 16, fontWeight: '700', color: '#e2e8f0', fontVariant: ['tabular-nums'] },
  questionCounter: { fontSize: 14, fontWeight: '700', color: '#e2e8f0', width: 50, textAlign: 'right' },
  progressBar: { height: 4, backgroundColor: '#1f2937', marginHorizontal: 16 },
  progressFill: { height: '100%', backgroundColor: '#f59e0b', borderRadius: 2 },
  examBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', backgroundColor: 'rgba(245, 158, 11, 0.1)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  examBadgeText: { fontSize: 10, fontWeight: '700', letterSpacing: 1, color: '#f59e0b' },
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
  submitBtn: { backgroundColor: '#f59e0b', borderRadius: 12, padding: 16, alignItems: 'center' },
  submitBtnDisabled: { opacity: 0.4 },
  submitText: { fontSize: 16, fontWeight: '700', color: '#000' },
  nextBtn: { backgroundColor: '#f59e0b', borderRadius: 12, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  nextText: { fontSize: 16, fontWeight: '700', color: '#000' },
  // Intro
  introCard: { backgroundColor: '#111827', borderRadius: 16, padding: 32, borderWidth: 0.5, borderColor: '#374151', alignItems: 'center' },
  introIcon: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(245, 158, 11, 0.15)', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  introTitle: { fontSize: 20, fontWeight: '800', color: '#e2e8f0', marginBottom: 8, textAlign: 'center' },
  introDesc: { fontSize: 14, color: '#94a3b8', textAlign: 'center', lineHeight: 22 },
  rulesCard: { backgroundColor: '#111827', borderRadius: 12, padding: 16, borderWidth: 0.5, borderColor: '#374151', gap: 12 },
  rulesLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 1.5, color: '#64748b', marginBottom: 4 },
  ruleRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  ruleText: { fontSize: 14, color: '#e2e8f0' },
  startBtn: { backgroundColor: '#f59e0b', borderRadius: 12, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  startText: { fontSize: 16, fontWeight: '700', color: '#000' },
  cancelBtn: { backgroundColor: '#1f2937', borderRadius: 12, padding: 14, alignItems: 'center', borderWidth: 0.5, borderColor: '#374151' },
  cancelText: { fontSize: 14, fontWeight: '600', color: '#94a3b8' },
  // Results
  resultsCard: { backgroundColor: '#111827', borderRadius: 16, padding: 32, borderWidth: 0.5, borderColor: '#374151', alignItems: 'center' },
  scoreBubble: { width: 100, height: 100, borderRadius: 50, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  scoreNumber: { fontSize: 32, fontWeight: '800', color: '#fff' },
  resultsTitle: { fontSize: 24, fontWeight: '800', color: '#e2e8f0', marginBottom: 4 },
  resultsSubtitle: { fontSize: 16, color: '#94a3b8', marginBottom: 12 },
  resultsDesc: { fontSize: 14, color: '#94a3b8', textAlign: 'center', lineHeight: 22, marginBottom: 12 },
  timeUsedBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#1f2937', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  timeUsedText: { fontSize: 12, color: '#94a3b8' },
  card: { backgroundColor: '#111827', borderRadius: 12, padding: 16, borderWidth: 0.5, borderColor: '#374151' },
  breakdownLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 1.5, color: '#64748b', marginBottom: 4 },
  breakdownHint: { fontSize: 11, color: '#4b5563', marginBottom: 12 },
  moduleRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 0.5, borderBottomColor: '#1f2937' },
  moduleRowTitle: { fontSize: 13, fontWeight: '600', color: '#e2e8f0' },
  moduleRowScore: { fontSize: 11, color: '#64748b', marginTop: 2 },
  modulePctBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, marginLeft: 12 },
  modulePctText: { fontSize: 13, fontWeight: '700' },
  dotGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  scoreDot: { width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  scoreDotText: { fontSize: 12, fontWeight: '700', color: '#fff' },
  retryBtn: { backgroundColor: '#f59e0b', borderRadius: 12, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  retryText: { fontSize: 15, fontWeight: '700', color: '#000' },
});
