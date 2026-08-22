// ================================================
// CampusPulse AI - Mock AI Service Layer
// Easy to replace with real API (OpenAI, Gemini, etc.)
// ================================================

export interface MistakeAnalysis {
  mistakeType: string;
  subject: string;
  concept: string;
  confidence: 'High' | 'Medium' | 'Low';
  explanation: string;
  prevention: string;
  recommendation: string;
  practiceCount: number;
  severity: 'low' | 'medium' | 'high';
}

export interface WellnessReflection {
  summary: string;
  recommendation: string;
  smallWin: string;
  energyTip: string;
}

export interface PatternInsight {
  icon: string;
  title: string;
  description: string;
  actionable: string;
}

export interface StudyRecommendation {
  subject: string;
  duration: number;
  priority: 'high' | 'medium' | 'low';
  focus: string;
  reason: string;
}

// ================================================
// MISTAKE ANALYZER
// ================================================
export async function analyzeMistake(
  subject: string,
  question: string,
  myAnswer: string,
  correctAnswer: string,
  reasoning: string
): Promise<MistakeAnalysis> {
  // Simulate network delay for realism
  await delay(3500);

  const subjectLower = subject.toLowerCase();
  const questionLower = question.toLowerCase();
  const reasoningLower = reasoning.toLowerCase();

  // Intelligent classification logic
  let mistakeType = 'Calculation Error';
  let concept = 'Core Concepts';
  let severity: 'low' | 'medium' | 'high' = 'medium';
  let confidence: 'High' | 'Medium' | 'Low' = 'High';

  // Subject-aware classification
  if (subjectLower.includes('math') || subjectLower.includes('maths')) {
    if (questionLower.includes('equation') || questionLower.includes('solve')) {
      mistakeType = 'Calculation Error';
      concept = 'Linear Equations';
    } else if (questionLower.includes('derivative') || questionLower.includes('integral')) {
      mistakeType = 'Concept Gap';
      concept = 'Calculus';
    } else if (questionLower.includes('probability')) {
      mistakeType = 'Concept Gap';
      concept = 'Probability';
    } else {
      mistakeType = 'Calculation Error';
      concept = 'Arithmetic & Algebra';
    }
  } else if (subjectLower.includes('physics')) {
    mistakeType = reasoningLower.includes('formula') ? 'Formula Misapplication' : 'Concept Gap';
    concept = questionLower.includes('force') ? 'Newton\'s Laws' : 
              questionLower.includes('wave') ? 'Wave Physics' : 
              'Applied Physics';
  } else if (subjectLower.includes('chemistry') || subjectLower.includes('chem')) {
    mistakeType = 'Concept Gap';
    concept = questionLower.includes('balance') ? 'Chemical Equations' : 'Chemical Theory';
  } else if (subjectLower.includes('computer') || subjectLower.includes('cs')) {
    mistakeType = 'Logic Error';
    concept = questionLower.includes('algorithm') ? 'Algorithms' : 'Programming Concepts';
  } else if (subjectLower.includes('english')) {
    mistakeType = 'Comprehension Gap';
    concept = 'Language Analysis';
  }

  // Severity from reasoning quality
  if (reasoningLower.length < 20) severity = 'high';
  else if (reasoningLower.length > 60) severity = 'low';
  else severity = 'medium';

  // Confidence from answer proximity  
  const myNum = parseFloat(myAnswer);
  const correctNum = parseFloat(correctAnswer);
  if (!isNaN(myNum) && !isNaN(correctNum)) {
    const diff = Math.abs(myNum - correctNum) / Math.abs(correctNum || 1);
    if (diff < 0.1) confidence = 'High';
    else if (diff < 0.5) confidence = 'Medium';
    else confidence = 'Low';
  }

  const explanations: Record<string, string> = {
    'Calculation Error': `The conceptual approach was correct — you identified the right method. However, a small arithmetic slip during the calculation changed the final result. This is very common and fixable with one simple habit: writing each step on a new line.`,
    'Concept Gap': `There's a missing link in how this concept is understood. The method applied works in a related but different situation. Revisiting the core definition will make future questions like this straightforward.`,
    'Formula Misapplication': `You recalled the right formula family, but applied it in the wrong context. The variables or conditions didn't quite match. A quick checklist of "when does this formula apply?" before solving will help.`,
    'Logic Error': `The reasoning pathway had a branch that didn't follow from the previous step. This is actually a great mistake to catch early — it shows strong initial thinking that just needs refinement at one specific point.`,
    'Comprehension Gap': `The question was interpreted slightly differently than intended. Re-reading the question with attention to qualifying words (always, sometimes, only, except) will close this gap quickly.`,
  };

  const preventions: Record<string, string> = {
    'Calculation Error': `After each calculation step, write: "Step ✓" before moving forward. At the final step, substitute your answer back into the original equation to verify it holds.`,
    'Concept Gap': `Create a one-page concept map for this topic — just the key idea, the conditions it applies in, and two example questions. Review it once before sleeping, once before the next study session.`,
    'Formula Misapplication': `Build a small "formula card" for each formula you know: Formula → When to use → When NOT to use. 3 minutes per formula, huge return.`,
    'Logic Error': `Slow down between reasoning steps. After each step, ask: "Does this follow from what I wrote before it?" If you need to explain it aloud, do so.`,
    'Comprehension Gap': `Read the question twice: first for general meaning, second to underline the exact requirement. Circle qualifier words. Then answer.`,
  };

  const recommendations: Record<string, string> = {
    'Calculation Error': `Try 5 targeted questions on ${concept} — but for each one, verify your answer by substituting back. Focus on the verification habit, not speed.`,
    'Concept Gap': `Spend 20 minutes with the textbook definition of ${concept}, then solve 3 problems with the book open, and 3 with it closed. Notice what you missed.`,
    'Formula Misapplication': `Write out the formula with labeled variables, then solve 4 problems where you first identify whether the formula applies, before solving.`,
    'Logic Error': `Practice stepping through 3 similar problems narrating each step aloud. This metacognitive approach catches logic gaps early.`,
    'Comprehension Gap': `Practice with 5 past paper questions from ${subject} — your only rule: highlight the key requirement before writing anything.`,
  };

  return {
    mistakeType,
    subject,
    concept,
    confidence,
    explanation: explanations[mistakeType] || explanations['Calculation Error'],
    prevention: preventions[mistakeType] || preventions['Calculation Error'],
    recommendation: recommendations[mistakeType] || recommendations['Calculation Error'],
    practiceCount: severity === 'high' ? 8 : severity === 'medium' ? 5 : 3,
    severity,
  };
}

// ================================================
// WELLNESS REFLECTION GENERATOR
// ================================================
export async function generateWellnessReflection(
  energy: number,
  mood: number,
  pressure: number,
  social: number,
  rest: number
): Promise<WellnessReflection> {
  await delay(800);

  const overallScore = (energy + mood + (10 - pressure) + social + rest) / 5;
  const isLowEnergy = energy <= 4;
  const isHighPressure = pressure >= 7;
  const isLowSocial = social <= 4;
  const isLowRest = rest <= 4;

  let summary = '';
  let recommendation = '';
  let smallWin = '';
  let energyTip = '';

  if (isHighPressure && isLowEnergy) {
    summary = 'Your academic pressure is elevated while your energy reserves are running lower than ideal. This combination is very common around busy study periods — and completely manageable.';
    recommendation = 'Try the "3 important things" rule: identify just three things that matter most today, and do those first. Give yourself permission to leave the rest for tomorrow.';
    smallWin = 'Take one 5-minute break right now — step away from your desk, drink some water, look out a window. This alone resets your focus meaningfully.';
    energyTip = 'Even 20 minutes of light movement today will improve your alertness for the next 2–3 hours.';
  } else if (isLowRest) {
    summary = "Your rest levels suggest you haven't had the recovery time your brain needs to consolidate what you're learning. Memory formation and problem-solving both depend heavily on sleep quality.";
    recommendation = 'Protect at least 7 hours tonight. Even one well-rested day can improve your academic accuracy by a meaningful amount.';
    smallWin = 'Set a "wind-down" alarm 45 minutes before your target sleep time. Just having the reminder changes behavior more than you\'d expect.';
    energyTip = 'Avoid screens 30 minutes before bed. Try reading your notes instead — it doubles as revision.';
  } else if (isLowSocial && mood <= 5) {
    summary = 'Your mood and social connection scores suggest you might be spending a lot of time in your own head lately. This is normal in intense study periods, but connection is a natural mood booster.';
    recommendation = 'Even one meaningful 10-minute conversation with a friend or classmate today can shift your mental state noticeably.';
    smallWin = 'Send one message to someone you haven\'t spoken to in a few days. Just checking in — no agenda needed.';
    energyTip = 'Try studying in a shared space (library, café, common room) today instead of alone. Ambient presence of others often increases focus.';
  } else if (overallScore >= 7) {
    summary = 'You\'re arriving today in a genuinely good place. Your energy, mood, and overall balance are well-aligned. This is a great time to tackle something you\'ve been putting off.';
    recommendation = 'Use this window of high readiness to work on your most challenging concept or the subject you find hardest. Good conditions deserve big tasks.';
    smallWin = 'Write down one thing you\'re currently doing well academically. Acknowledging progress is part of maintaining momentum.';
    energyTip = 'On high-energy days, try the Pomodoro technique: 25 min focused work + 5 min break × 4, then a longer break. You\'ll be surprised how much you accomplish.';
  } else {
    summary = 'You\'re in a moderate place today — not your peak, not your lowest. This is actually a perfectly fine state to make steady, calm progress.';
    recommendation = 'Focus on consistent small effort today rather than trying to do everything. Even 60% progress on a key topic beats 0% on all topics.';
    smallWin = 'Pick one subject, set a 30-minute timer, and just start. Starting is the hardest part — once you\'re in it, momentum builds naturally.';
    energyTip = 'Stay hydrated and take a short walk between study sessions. These simple habits have a surprising impact on focus quality.';
  }

  return { summary, recommendation, smallWin, energyTip };
}

// ================================================
// PATTERN INSIGHTS GENERATOR
// ================================================
export async function generatePatternInsights(
  energy: number,
  mood: number,
  pressure: number,
  marks: Record<string, number>
): Promise<PatternInsight[]> {
  await delay(600);

  const avgMarks = Object.values(marks).reduce((a, b) => a + b, 0) / Object.values(marks).length;
  const weakSubject = Object.entries(marks).sort(([, a], [, b]) => a - b)[0];
  const strongSubject = Object.entries(marks).sort(([, a], [, b]) => b - a)[0];

  const insights: PatternInsight[] = [
    {
      icon: '👀',
      title: 'Energy–Accuracy Link',
      description: `On days when your energy is ≥7, your average academic accuracy tends to be significantly higher. Your current energy is ${energy}/10 — ${energy >= 7 ? 'a good day for challenging work' : 'consider lighter revision today'}.`,
      actionable: energy >= 7 ? 'Tackle your hardest subject now.' : 'Focus on review rather than new material.',
    },
    {
      icon: '📊',
      title: 'Your Strongest Subject',
      description: `${strongSubject[0]} shows your most consistent performance at ${strongSubject[1]}%. You demonstrate strong conceptual retention in this area — a sign of genuine mastery.`,
      actionable: `Use your ${strongSubject[0]} skills as a confidence base when you're feeling pressure.`,
    },
    {
      icon: '🎯',
      title: 'Growth Opportunity',
      description: `${weakSubject[0]} at ${weakSubject[1]}% represents your clearest growth area right now. Small, consistent sessions (25–30 min, 3× per week) tend to move scores in this range faster than marathon sessions.`,
      actionable: `Schedule 3 short ${weakSubject[0]} sessions this week.`,
    },
    {
      icon: '🔥',
      title: 'Pressure Pattern',
      description: `Your academic pressure is currently ${pressure}/10. ${pressure >= 7 ? 'High-pressure periods tend to increase careless errors by 15–20%. Slowing down slightly actually saves time.' : 'Moderate pressure is often a performance sweet spot — channel it productively.'}`,
      actionable: pressure >= 7 ? 'Add 2 minutes of answer-checking to each question.' : 'Maintain your current study rhythm.',
    },
    {
      icon: '💡',
      title: 'Session Length Insight',
      description: `Based on your patterns, sessions of 25–35 minutes tend to produce better retention than longer unbroken sessions. Your brain consolidates information better with deliberate breaks.`,
      actionable: 'Try 25-min focused blocks with 5-min breaks today.',
    },
  ];

  return insights;
}

// ================================================
// STUDY RECOMMENDATION
// ================================================
export async function generateStudyRecommendation(
  marks: Record<string, number>,
  energy: number,
  pressure: number
): Promise<StudyRecommendation[]> {
  await delay(400);

  const recs: StudyRecommendation[] = Object.entries(marks)
    .sort(([, a], [, b]) => a - b)
    .map(([subject, score], idx) => ({
      subject,
      duration: energy >= 7 ? (idx === 0 ? 45 : 30) : (idx === 0 ? 30 : 20),
      priority: idx === 0 ? 'high' : idx === 1 ? 'medium' : 'low',
      focus: score < 70 ? 'Core concept review' : score < 85 ? 'Practice problems' : 'Advanced applications',
      reason: score < 70 ? 'Below target — needs immediate attention' : 
               score < 85 ? 'Near target — consistent practice will push it over' : 
               'Strong — maintain with lighter sessions',
    }));

  return recs;
}

// ================================================
// UTILITY
// ================================================
function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ================================================
// GRADE CALCULATOR
// ================================================
export function calculateGrades(marks: Record<string, number>) {
  const values = Object.values(marks);
  const total = values.reduce((a, b) => a + b, 0);
  const average = total / values.length;
  const maxPossible = values.length * 100;
  const percentage = (total / maxPossible) * 100;
  
  const sorted = Object.entries(marks).sort(([, a], [, b]) => b - a);
  const strongest = sorted[0];
  const weakest = sorted[sorted.length - 1];

  let grade = '';
  if (percentage >= 90) grade = 'A+';
  else if (percentage >= 80) grade = 'A';
  else if (percentage >= 70) grade = 'B+';
  else if (percentage >= 60) grade = 'B';
  else if (percentage >= 50) grade = 'C';
  else grade = 'D';

  return { total, average, percentage, strongest, weakest, grade };
}

export function calculateRequiredScore(
  currentPercentage: number,
  targetPercentage: number,
  remainingMarks: number,
  totalMarks: number = 100
): { required: number; isAchievable: boolean; message: string } {
  // This is a simplified estimate
  const gap = targetPercentage - currentPercentage;
  const required = Math.max(0, (gap / 100) * totalMarks + (remainingMarks * 0.5));
  const requiredPct = (required / remainingMarks) * 100;
  const isAchievable = requiredPct <= 100;

  return {
    required: Math.min(remainingMarks, Math.round(required)),
    isAchievable,
    message: isAchievable 
      ? `Scoring ${Math.round(requiredPct)}%+ in remaining assessments should help you reach your target. This is an estimate.`
      : `Your target may be difficult to reach in remaining assessments alone. Focus on maximizing every mark — each one counts.`,
  };
}
