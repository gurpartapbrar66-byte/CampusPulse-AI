import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

// ================================================
// TYPES
// ================================================
export interface StudentData {
  mode: 'demo' | 'my';
  marks: {
    Mathematics: number;
    Physics: number;
    'Computer Science': number;
    Chemistry: number;
    English: number;
  };
  wellness: {
    energy: number;
    mood: number;
    pressure: number;
    social: number;
    rest: number;
  };
  mistakes: Array<{
    id: string;
    subject: string;
    mistakeType: string;
    concept: string;
    timestamp: string;
    severity: 'low' | 'medium' | 'high';
  }>;
  smallWins: Array<{
    id: string;
    text: string;
    completed: boolean;
    category: string;
  }>;
  socialSpark: {
    streak: number;
    accepted: boolean;
    lastAccepted: string;
  };
  studyHours: number;
}

export const DEMO_DATA: StudentData = {
  mode: 'demo',
  marks: {
    Mathematics: 82,
    Physics: 74,
    'Computer Science': 91,
    Chemistry: 68,
    English: 88,
  },
  wellness: {
    energy: 6,
    mood: 7,
    pressure: 8,
    social: 5,
    rest: 6,
  },
  mistakes: [
    { id: '1', subject: 'Mathematics', mistakeType: 'Calculation Error', concept: 'Linear Equations', timestamp: '2026-08-20', severity: 'medium' },
    { id: '2', subject: 'Mathematics', mistakeType: 'Calculation Error', concept: 'Quadratic Formula', timestamp: '2026-08-19', severity: 'medium' },
    { id: '3', subject: 'Mathematics', mistakeType: 'Concept Gap', concept: 'Integration', timestamp: '2026-08-18', severity: 'high' },
    { id: '4', subject: 'Physics', mistakeType: 'Formula Misapplication', concept: 'Newton\'s Laws', timestamp: '2026-08-21', severity: 'medium' },
    { id: '5', subject: 'Physics', mistakeType: 'Concept Gap', concept: 'Wave Optics', timestamp: '2026-08-17', severity: 'high' },
    { id: '6', subject: 'Chemistry', mistakeType: 'Concept Gap', concept: 'Organic Reactions', timestamp: '2026-08-20', severity: 'high' },
    { id: '7', subject: 'Chemistry', mistakeType: 'Careless Error', concept: 'Stoichiometry', timestamp: '2026-08-16', severity: 'low' },
    { id: '8', subject: 'Computer Science', mistakeType: 'Logic Error', concept: 'Recursion', timestamp: '2026-08-22', severity: 'medium' },
    { id: '9', subject: 'Mathematics', mistakeType: 'Time Pressure', concept: 'Trigonometry', timestamp: '2026-08-15', severity: 'medium' },
    { id: '10', subject: 'English', mistakeType: 'Comprehension Gap', concept: 'Literary Analysis', timestamp: '2026-08-14', severity: 'low' },
  ],
  smallWins: [
    { id: '1', text: 'Review Physics formulas — 25 min', completed: true, category: 'academic' },
    { id: '2', text: 'Solve 5 accuracy questions', completed: true, category: 'academic' },
    { id: '3', text: 'Take a 5-minute breathing break', completed: true, category: 'wellness' },
    { id: '4', text: 'Talk to one classmate', completed: false, category: 'social' },
    { id: '5', text: 'Organise tomorrow\'s study plan', completed: false, category: 'planning' },
  ],
  socialSpark: {
    streak: 4,
    accepted: false,
    lastAccepted: '2026-08-21',
  },
  studyHours: 6,
};

// ================================================
// CONTEXT
// ================================================
interface AppContextType {
  data: StudentData;
  setMode: (mode: 'demo' | 'my') => void;
  updateMarks: (marks: Partial<StudentData['marks']>) => void;
  updateWellness: (wellness: Partial<StudentData['wellness']>) => void;
  addMistake: (mistake: Omit<StudentData['mistakes'][0], 'id' | 'timestamp'>) => void;
  toggleSmallWin: (id: string) => void;
  addSmallWin: (text: string, category: string) => void;
  acceptSocialSpark: () => void;
  pulseScore: number;
  academicScore: number;
  wellnessScore: number;
  socialScore: number;
  mistakeDistribution: Record<string, number>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// ================================================
// PROVIDER
// ================================================
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<StudentData>(() => {
    try {
      const stored = localStorage.getItem('campuspulse-data');
      if (stored) {
        const parsed = JSON.parse(stored);
        return { ...DEMO_DATA, ...parsed };
      }
    } catch {}
    return DEMO_DATA;
  });

  useEffect(() => {
    try {
      localStorage.setItem('campuspulse-data', JSON.stringify(data));
    } catch {}
  }, [data]);

  const setMode = useCallback((mode: 'demo' | 'my') => {
    if (mode === 'demo') {
      setData(DEMO_DATA);
    } else {
      setData(prev => ({ ...prev, mode: 'my' }));
    }
  }, []);

  const updateMarks = useCallback((marks: Partial<StudentData['marks']>) => {
    setData(prev => ({ ...prev, marks: { ...prev.marks, ...marks } }));
  }, []);

  const updateWellness = useCallback((wellness: Partial<StudentData['wellness']>) => {
    setData(prev => ({ ...prev, wellness: { ...prev.wellness, ...wellness } }));
  }, []);

  const addMistake = useCallback((mistake: Omit<StudentData['mistakes'][0], 'id' | 'timestamp'>) => {
    const newMistake = {
      ...mistake,
      id: Date.now().toString(),
      timestamp: new Date().toISOString().split('T')[0],
    };
    setData(prev => ({ ...prev, mistakes: [newMistake, ...prev.mistakes] }));
  }, []);

  const toggleSmallWin = useCallback((id: string) => {
    setData(prev => ({
      ...prev,
      smallWins: prev.smallWins.map(w => w.id === id ? { ...w, completed: !w.completed } : w),
    }));
  }, []);

  const addSmallWin = useCallback((text: string, category: string) => {
    const newWin = { id: Date.now().toString(), text, completed: false, category };
    setData(prev => ({ ...prev, smallWins: [newWin, ...prev.smallWins] }));
  }, []);

  const acceptSocialSpark = useCallback(() => {
    setData(prev => ({
      ...prev,
      socialSpark: { ...prev.socialSpark, accepted: true, lastAccepted: new Date().toISOString().split('T')[0] },
    }));
  }, []);

  // Computed scores
  const marksArr = Object.values(data.marks);
  const academicScore = Math.round(marksArr.reduce((a, b) => a + b, 0) / marksArr.length);
  
  const { energy, mood, pressure, social, rest } = data.wellness;
  const wellnessScore = Math.round(((energy + mood + (10 - pressure) + social + rest) / 50) * 100);
  const socialScore = Math.round((social / 10) * 100);
  const pulseScore = Math.round((academicScore * 0.5 + wellnessScore * 0.3 + socialScore * 0.2));

  // Mistake distribution
  const mistakeDistribution = data.mistakes.reduce((acc, m) => {
    acc[m.mistakeType] = (acc[m.mistakeType] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <AppContext.Provider value={{
      data, setMode, updateMarks, updateWellness, addMistake,
      toggleSmallWin, addSmallWin, acceptSocialSpark,
      pulseScore, academicScore, wellnessScore, socialScore, mistakeDistribution,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
