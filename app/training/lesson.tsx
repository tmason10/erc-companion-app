import { useState, useEffect, useRef } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { Audio } from 'expo-av';
import { GUIDED_LESSONS } from '../../lib/mock/lessons';
import { getAudioAsset } from '../../lib/audio-assets';
import { DIAGRAMS } from '../../components/diagrams';

export default function LessonScreen() {
  const { lessonId } = useLocalSearchParams<{ lessonId: string }>();
  const lesson = GUIDED_LESSONS.find(l => l.id === lessonId);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [checkpointScore, setCheckpointScore] = useState({ correct: 0, total: 0 });
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioLoaded, setAudioLoaded] = useState(false);
  const soundRef = useRef<Audio.Sound | null>(null);

  // Load audio for current content slide
  useEffect(() => {
    if (!lesson) return;
    const slide = lesson.slides[currentSlide];
    if (slide.type !== 'content') {
      setAudioLoaded(false);
      return;
    }

    let cancelled = false;
    const audioAsset = getAudioAsset(lesson.id, currentSlide);
    if (!audioAsset) {
      setAudioLoaded(false);
      return;
    }

    async function loadAudio() {
      // Unload previous
      if (soundRef.current) {
        await soundRef.current.unloadAsync();
        soundRef.current = null;
      }
      setIsPlaying(false);
      setAudioLoaded(false);

      try {
        await Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
        const { sound, status } = await Audio.Sound.createAsync(
          audioAsset,
          { shouldPlay: false },
          (playbackStatus) => {
            if (!cancelled && playbackStatus.isLoaded && playbackStatus.didJustFinish) {
              setIsPlaying(false);
            }
          }
        );
        if (!cancelled && status.isLoaded) {
          soundRef.current = sound;
          setAudioLoaded(true);
        }
      } catch (e) {
        console.warn('Audio load failed:', e);
        if (!cancelled) setAudioLoaded(false);
      }
    }

    loadAudio();
    return () => {
      cancelled = true;
      soundRef.current?.unloadAsync();
    };
  }, [currentSlide, lesson?.id]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      soundRef.current?.unloadAsync();
    };
  }, []);

  if (!lesson) {
    return (
      <SafeAreaView style={s.safe} edges={['top']}>
        <Text style={{ color: '#fff', padding: 20 }}>Lesson not found</Text>
      </SafeAreaView>
    );
  }

  const slide = lesson.slides[currentSlide];
  const totalSlides = lesson.slides.length;
  const progressPct = ((currentSlide + 1) / totalSlides) * 100;
  const isLastSlide = currentSlide === totalSlides - 1;

  async function toggleAudio() {
    if (!soundRef.current) return;
    if (isPlaying) {
      await soundRef.current.pauseAsync();
      setIsPlaying(false);
    } else {
      const status = await soundRef.current.getStatusAsync();
      if (status.isLoaded && status.durationMillis && status.positionMillis >= status.durationMillis - 100) {
        await soundRef.current.setPositionAsync(0);
      }
      await soundRef.current.playAsync();
      setIsPlaying(true);
    }
  }

  function handleCheckpointSubmit() {
    if (selectedAnswer === null || slide.type !== 'checkpoint') return;
    const isCorrect = selectedAnswer === slide.correctAnswer;
    setCheckpointScore(prev => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
    }));
    setAnswered(true);
  }

  async function handleNext() {
    // Stop any playing audio
    if (soundRef.current) {
      try {
        const status = await soundRef.current.getStatusAsync();
        if (status.isLoaded) {
          await soundRef.current.stopAsync();
        }
      } catch {}
      setIsPlaying(false);
    }
    if (isLastSlide) {
      router.back();
      return;
    }
    setCurrentSlide(prev => prev + 1);
    setSelectedAnswer(null);
    setAnswered(false);
  }

  function canProceed(): boolean {
    if (slide.type === 'content') return true;
    if (slide.type === 'checkpoint') return answered;
    return true;
  }

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      {/* Header */}
      <View style={s.topBar}>
        <Pressable onPress={() => { soundRef.current?.stopAsync().catch(() => {}); router.back(); }} style={s.backBtn}>
          <Ionicons name="close" size={22} color="#94a3b8" />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={s.lessonName} numberOfLines={1}>{lesson.title}</Text>
        </View>
        <Text style={s.slideCounter}>{currentSlide + 1} / {totalSlides}</Text>
      </View>

      {/* Progress */}
      <View style={s.progressBar}>
        <View style={[s.progressFill, { width: `${progressPct}%` }]} />
      </View>

      {/* Checkpoint score */}
      {checkpointScore.total > 0 && (
        <View style={s.scoreStrip}>
          <Ionicons name="checkmark-circle" size={14} color="#10b981" />
          <Text style={s.scoreText}>
            {checkpointScore.correct}/{checkpointScore.total} checkpoints correct
          </Text>
        </View>
      )}

      <ScrollView contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 40 }}>
        {/* Content Slide */}
        {slide.type === 'content' && (
          <>
            {/* Audio player */}
            {audioLoaded && (
              <Pressable style={s.audioBar} onPress={toggleAudio}>
                <Ionicons
                  name={isPlaying ? 'pause-circle' : 'play-circle'}
                  size={36}
                  color="#f59e0b"
                />
                <View style={{ flex: 1 }}>
                  <Text style={s.audioLabel}>
                    {isPlaying ? 'Playing narration...' : 'Listen to this section'}
                  </Text>
                  <Text style={s.audioSub}>Tyler's voice · Tap to {isPlaying ? 'pause' : 'play'}</Text>
                </View>
                <View style={s.audioWaves}>
                  {[12, 18, 8, 22, 14, 10, 16].map((h, i) => (
                    <View
                      key={i}
                      style={[
                        s.audioWaveBar,
                        { height: isPlaying ? h : 4, opacity: isPlaying ? 1 : 0.3 },
                      ]}
                    />
                  ))}
                </View>
              </Pressable>
            )}

            <View style={s.contentCard}>
              <Text style={s.contentTitle}>{slide.title}</Text>
              {slide.body.split('\n\n').map((para, i) => (
                <Text key={i} style={s.contentBody}>{para.trim()}</Text>
              ))}
            </View>

            {/* Visual diagram */}
            {slide.diagram && DIAGRAMS[slide.diagram] && (() => {
              const DiagramComponent = DIAGRAMS[slide.diagram!];
              return <DiagramComponent />;
            })()}

            {slide.highlight && (
              <View style={s.highlightCard}>
                <Ionicons name="bulb" size={16} color="#f59e0b" />
                <Text style={s.highlightText}>{slide.highlight}</Text>
              </View>
            )}
          </>
        )}

        {/* Checkpoint Slide */}
        {slide.type === 'checkpoint' && (
          <>
            <View style={s.checkpointHeader}>
              <View style={s.checkpointBadge}>
                <Ionicons name="help-circle" size={14} color="#f59e0b" />
                <Text style={s.checkpointLabel}>CHECKPOINT</Text>
              </View>
            </View>

            <View style={s.questionCard}>
              <Text style={s.questionText}>{slide.question}</Text>
            </View>

            {slide.choices.map((choice, i) => {
              const letter = String.fromCharCode(65 + i);
              const isSelected = selectedAnswer === i;
              const isCorrect = i === slide.correctAnswer;

              let choiceStyle = s.choiceDefault;
              let letterBg = '#1f2937';
              if (answered) {
                if (isCorrect) { choiceStyle = s.choiceCorrect; letterBg = '#10b981'; }
                else if (isSelected && !isCorrect) { choiceStyle = s.choiceWrong; letterBg = '#ef4444'; }
              } else if (isSelected) { choiceStyle = s.choiceSelected; letterBg = '#2d5a8e'; }

              return (
                <Pressable
                  key={i}
                  style={[s.choiceBtn, choiceStyle]}
                  onPress={() => !answered && setSelectedAnswer(i)}
                  disabled={answered}
                >
                  <View style={[s.choiceLetter, { backgroundColor: letterBg }]}>
                    {answered && isCorrect ? (
                      <Ionicons name="checkmark" size={14} color="#fff" />
                    ) : answered && isSelected && !isCorrect ? (
                      <Ionicons name="close" size={14} color="#fff" />
                    ) : (
                      <Text style={s.choiceLetterText}>{letter}</Text>
                    )}
                  </View>
                  <Text style={s.choiceText}>{choice}</Text>
                </Pressable>
              );
            })}

            {!answered && (
              <Pressable
                style={[s.submitBtn, selectedAnswer === null && s.submitDisabled]}
                onPress={handleCheckpointSubmit}
                disabled={selectedAnswer === null}
              >
                <Text style={s.submitText}>Check Answer</Text>
              </Pressable>
            )}

            {answered && (
              <View style={[s.feedbackCard, selectedAnswer === slide.correctAnswer ? s.feedbackCorrect : s.feedbackWrong]}>
                <View style={s.feedbackHeader}>
                  <Ionicons
                    name={selectedAnswer === slide.correctAnswer ? 'checkmark-circle' : 'close-circle'}
                    size={20}
                    color={selectedAnswer === slide.correctAnswer ? '#10b981' : '#ef4444'}
                  />
                  <Text style={[s.feedbackTitle, {
                    color: selectedAnswer === slide.correctAnswer ? '#10b981' : '#ef4444',
                  }]}>
                    {selectedAnswer === slide.correctAnswer ? 'Correct!' : 'Not quite — here\'s why:'}
                  </Text>
                </View>
                <Text style={s.feedbackText}>{slide.explanation}</Text>
              </View>
            )}
          </>
        )}

        {/* Next button */}
        {canProceed() && (
          <Pressable style={s.nextBtn} onPress={handleNext}>
            <Text style={s.nextText}>
              {isLastSlide ? 'Complete Lesson' : slide.type === 'content' ? 'Continue' : 'Next'}
            </Text>
            <Ionicons
              name={isLastSlide ? 'checkmark-circle' : 'arrow-forward'}
              size={18}
              color="#fff"
            />
          </Pressable>
        )}

        {isLastSlide && canProceed() && (
          <View style={s.completeNote}>
            <Ionicons name="ribbon" size={16} color="#10b981" />
            <Text style={s.completeText}>
              Lesson complete — {checkpointScore.correct}/{checkpointScore.total} checkpoints correct
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0a0f1a' },
  topBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8, gap: 8 },
  backBtn: { width: 36, height: 36, justifyContent: 'center', alignItems: 'center' },
  lessonName: { fontSize: 14, fontWeight: '600', color: '#94a3b8' },
  slideCounter: { fontSize: 13, fontWeight: '700', color: '#e2e8f0' },
  progressBar: { height: 4, backgroundColor: '#1f2937', marginHorizontal: 16, borderRadius: 2 },
  progressFill: { height: '100%', backgroundColor: '#2d5a8e', borderRadius: 2 },
  scoreStrip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 16, paddingTop: 8 },
  scoreText: { fontSize: 12, color: '#10b981', fontWeight: '500' },

  // Audio player
  audioBar: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: 'rgba(245, 158, 11, 0.1)', borderRadius: 14, padding: 12, borderWidth: 1, borderColor: 'rgba(245, 158, 11, 0.25)' },
  audioLabel: { fontSize: 14, fontWeight: '600', color: '#fbbf24' },
  audioSub: { fontSize: 11, color: '#94a3b8', marginTop: 1 },
  audioWaves: { flexDirection: 'row', alignItems: 'center', gap: 2, height: 24 },
  audioWaveBar: { width: 3, backgroundColor: '#f59e0b', borderRadius: 2 },

  // Content
  contentCard: { backgroundColor: '#111827', borderRadius: 14, padding: 20, borderWidth: 0.5, borderColor: '#374151' },
  contentTitle: { fontSize: 20, fontWeight: '800', color: '#e2e8f0', marginBottom: 12 },
  contentBody: { fontSize: 15, color: '#d1d5db', lineHeight: 24, marginBottom: 10 },
  highlightCard: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, backgroundColor: 'rgba(245, 158, 11, 0.12)', borderRadius: 12, padding: 14, borderWidth: 1, borderColor: 'rgba(245, 158, 11, 0.25)' },
  highlightText: { flex: 1, fontSize: 14, fontWeight: '600', color: '#fbbf24', lineHeight: 22 },

  // Checkpoint
  checkpointHeader: { alignItems: 'center', paddingTop: 4 },
  checkpointBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(245, 158, 11, 0.15)', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20 },
  checkpointLabel: { fontSize: 11, fontWeight: '800', letterSpacing: 1.5, color: '#f59e0b' },
  questionCard: { backgroundColor: '#111827', borderRadius: 14, padding: 20, borderWidth: 0.5, borderColor: '#374151' },
  questionText: { fontSize: 17, fontWeight: '600', color: '#e2e8f0', lineHeight: 26 },

  choiceBtn: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 12, borderWidth: 1.5 },
  choiceDefault: { backgroundColor: '#111827', borderColor: '#374151' },
  choiceSelected: { backgroundColor: '#1e3a5f22', borderColor: '#2d5a8e' },
  choiceCorrect: { backgroundColor: 'rgba(16, 185, 129, 0.1)', borderColor: '#10b981' },
  choiceWrong: { backgroundColor: 'rgba(239, 68, 68, 0.1)', borderColor: '#ef4444' },
  choiceLetter: { width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  choiceLetterText: { fontSize: 12, fontWeight: '700', color: '#94a3b8' },
  choiceText: { flex: 1, fontSize: 15, color: '#e2e8f0', lineHeight: 22 },

  submitBtn: { backgroundColor: '#2d5a8e', borderRadius: 12, padding: 16, alignItems: 'center' },
  submitDisabled: { opacity: 0.4 },
  submitText: { fontSize: 16, fontWeight: '700', color: '#fff' },

  feedbackCard: { borderRadius: 12, padding: 16, borderWidth: 1 },
  feedbackCorrect: { backgroundColor: 'rgba(16, 185, 129, 0.08)', borderColor: 'rgba(16, 185, 129, 0.3)' },
  feedbackWrong: { backgroundColor: 'rgba(239, 68, 68, 0.08)', borderColor: 'rgba(239, 68, 68, 0.3)' },
  feedbackHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  feedbackTitle: { fontSize: 15, fontWeight: '700' },
  feedbackText: { fontSize: 14, color: '#d1d5db', lineHeight: 22 },

  nextBtn: { backgroundColor: '#2d5a8e', borderRadius: 12, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  nextText: { fontSize: 16, fontWeight: '700', color: '#fff' },

  completeNote: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, justifyContent: 'center' },
  completeText: { fontSize: 13, color: '#10b981', fontWeight: '500' },
});
