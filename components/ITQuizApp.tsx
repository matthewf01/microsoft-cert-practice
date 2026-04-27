import React, { useState, useEffect, useMemo } from 'react';
import { 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Flag, 
  ChevronRight, 
  ChevronLeft, 
  RotateCcw, 
  BookOpen, 
  BarChart, 
  Clock,
  Menu,
  Shuffle,
  Target,
  Moon,
  Sun,
  Info,
  ExternalLink
} from 'lucide-react';
import { Question, QuizState } from '../types';

// --- Internal Components ---

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
}

const Button = ({ onClick, children, variant = 'primary', className = '', disabled = false, ...props }: ButtonProps) => {
  const baseStyle = "px-6 py-2 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-300 dark:bg-blue-500 dark:hover:bg-blue-600 dark:disabled:bg-blue-800",
    secondary: "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:border-slate-600",
    outline: "border-2 border-blue-600 text-blue-600 hover:bg-blue-50 dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-900/30",
    danger: "bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40 dark:border-red-800"
  };
  
  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-100 dark:border-slate-700 overflow-hidden ${className}`}>
    {children}
  </div>
);

// --- Utilities ---

export interface ScoreRecord {
  date: string;
  score: number;
  passed: boolean;
  time: number;
}

export const setCookie = (name: string, value: string, days: number) => {
  let expires = "";
  if (days) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    expires = "; expires=" + date.toUTCString();
  }
  document.cookie = name + "=" + encodeURIComponent(value) + expires + "; path=/";
}

export const getCookie = (name: string) => {
  const nameEQ = name + "=";
  const ca = document.cookie.split(';');
  for(let i=0;i < ca.length;i++) {
    let c = ca[i];
    while (c.charAt(0)==' ') c = c.substring(1,c.length);
    if (c.indexOf(nameEQ) == 0) return decodeURIComponent(c.substring(nameEQ.length,c.length));
  }
  return null;
}

const shuffleArray = (array: Question[]) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

// --- Main Application ---

export default function ITQuizApp() {
  const [examType, setExamType] = useState<'AZ-900' | 'SC-900' | 'AZ-104' | 'AI-900' | null>(null);
  const [quizState, setQuizState] = useState<QuizState>('start');
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<number>>(new Set());
  const [practiceMode, setPracticeMode] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false); 
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [filter, setFilter] = useState<'all' | 'incorrect' | 'flagged'>('all');
  
  // Dark Mode State
  const [isDark, setIsDark] = useState(false);
  const [darkReaderActive, setDarkReaderActive] = useState(false);

  useEffect(() => {
    const checkDarkReader = () => {
      const isDR = document.documentElement.hasAttribute('data-darkreader-mode') || !!document.querySelector('style.darkreader');
      setDarkReaderActive(isDR);
      if (isDR) {
        setIsDark(true);
        document.documentElement.classList.remove('dark');
      } else {
        const saved = localStorage.getItem('theme');
        if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
          setIsDark(true);
          document.documentElement.classList.add('dark');
        } else {
          setIsDark(false);
          document.documentElement.classList.remove('dark');
        }
      }
    };

    checkDarkReader();
    
    // Only check periodically instead of using MutationObserver which causes infinite loops
    const interval = setInterval(checkDarkReader, 2000);
    return () => clearInterval(interval);
  }, []);

  const toggleDarkMode = () => {
    if (darkReaderActive) {
      alert("Dark Reader extension is currently managing the dark theme. Please disable it for this site to use the built-in toggle.");
      return;
    }
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  // Initialize shuffle on start
  const handleStart = async (type: 'AZ-900' | 'SC-900' | 'AZ-104' | 'AI-900') => {
    setIsLoading(true);
    setExamType(type);
    
    try {
      let questions: Question[] = [];
      if (type === 'AZ-900') {
        const module = await import('../az900_questions');
        questions = module.AZ900_QUESTIONS;
      } else if (type === 'SC-900') {
        const module = await import('../sc900_questions');
        questions = module.SC900_QUESTIONS;
      } else if (type === 'AZ-104') {
        const module = await import('../az104_questions');
        questions = module.AZ104_QUESTIONS;
      } else if (type === 'AI-900') {
        const module = await import('../ai900_questions');
        questions = module.AI900_QUESTIONS;
      }
      
      setActiveQuestions(shuffleArray(questions));
      setQuizState('active');
      setCurrentQuestionIndex(0);
      setUserAnswers({});
      setFlaggedQuestions(new Set());
      setTimeElapsed(0);
      setShowExplanation(false);
      setFilter('all');
    } catch (error) {
      console.error("Failed to load questions", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Timer
  useEffect(() => {
    let timer: number | undefined;
    if (quizState === 'active') {
      timer = window.setInterval(() => setTimeElapsed(prev => prev + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [quizState]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswer = (optionIndex: number) => {
    const qId = activeQuestions[currentQuestionIndex].id;
    setUserAnswers(prev => ({
      ...prev,
      [qId]: optionIndex
    }));
    if (practiceMode) {
      setShowExplanation(true);
    }
  };

  const toggleFlag = () => {
    const qId = activeQuestions[currentQuestionIndex].id;
    const newFlags = new Set(flaggedQuestions);
    if (newFlags.has(qId)) newFlags.delete(qId);
    else newFlags.add(qId);
    setFlaggedQuestions(newFlags);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < activeQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setShowExplanation(false);
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
      setShowExplanation(false);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    activeQuestions.forEach(q => {
      if (q.options[userAnswers[q.id]]?.isCorrect) correct++;
    });
    return Math.round((correct / activeQuestions.length) * 100);
  };

  const handleEndQuiz = () => {
    const score = calculateScore();
    const passed = score >= 80;
    
    if (examType) {
      const cookieName = `itquiz_scores_${examType}`;
      const existing = getCookie(cookieName);
      let scores: ScoreRecord[] = [];
      if (existing) {
        try { scores = JSON.parse(existing); } catch (e) {}
      }
      scores.push({ date: new Date().toISOString(), score, passed, time: timeElapsed });
      if (scores.length > 5) scores = scores.slice(-5);
      setCookie(cookieName, JSON.stringify(scores), 365);
    }
    
    setQuizState('review');
  };

  const categoryStats = useMemo(() => {
    const stats: Record<string, { total: number; correct: number }> = {};
    
    activeQuestions.forEach(q => {
      const cat = q.category;
      if (!stats[cat]) stats[cat] = { total: 0, correct: 0 };
      stats[cat].total++;
      if (q.options[userAnswers[q.id]]?.isCorrect) {
        stats[cat].correct++;
      }
    });

    return Object.entries(stats)
      .map(([name, { total, correct }]) => ({
        name,
        total,
        correct,
        percent: Math.round((correct / total) * 100)
      }))
      .sort((a, b) => a.percent - b.percent); // Sort by Score Ascending (Weakest first)
  }, [activeQuestions, userAnswers]);

  // --- SCREENS ---

  const renderStartScreen = () => {
    const az900Scores: ScoreRecord[] = JSON.parse(getCookie('itquiz_scores_AZ-900') || '[]');
    const sc900Scores: ScoreRecord[] = JSON.parse(getCookie('itquiz_scores_SC-900') || '[]');
    const az104Scores: ScoreRecord[] = JSON.parse(getCookie('itquiz_scores_AZ-104') || '[]');
    const ai900Scores: ScoreRecord[] = JSON.parse(getCookie('itquiz_scores_AI-900') || '[]');

    return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4 transition-colors duration-200">
      <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-100 dark:border-slate-700 overflow-hidden max-w-2xl w-full p-8 text-center space-y-6">
        <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <BookOpen className="w-10 h-10 text-blue-600 dark:text-blue-400" />
        </div>
        
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Microsoft Certification Prep</h1>
        <p className="text-slate-600 dark:text-slate-400 text-lg">
          Comprehensive review for AZ-900, SC-900, AZ-104, and AI-900 exams.
        </p>

        <div className="grid grid-cols-2 gap-4 text-left bg-slate-50 dark:bg-slate-900/50 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span className="font-medium text-slate-700 dark:text-slate-300">100 Questions Each</span>
          </div>
          <div className="flex items-center gap-2">
            <Shuffle className="w-5 h-5 text-purple-500" />
            <span className="font-medium text-slate-700 dark:text-slate-300">Randomized Order</span>
          </div>
          <div className="flex items-center gap-2">
            <Flag className="w-5 h-5 text-amber-500" />
            <span className="font-medium text-slate-700 dark:text-slate-300">Review Flagging</span>
          </div>
          <div className="flex items-center gap-2">
            <BarChart className="w-5 h-5 text-blue-500" />
            <span className="font-medium text-slate-700 dark:text-slate-300">Detailed Analytics</span>
          </div>
        </div>

        {(az900Scores.length > 0 || sc900Scores.length > 0 || az104Scores.length > 0 || ai900Scores.length > 0) && (
          <div className="text-left bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-100 dark:border-blue-800/50">
            <h3 className="font-bold text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-2">
              <Target className="w-4 h-4 text-blue-500" /> Previous Scores
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
              <div>
                <strong className="text-slate-600 dark:text-slate-400 block mb-1">AZ-900:</strong>
                {az900Scores.length > 0 ? az900Scores.map((s, i) => (
                  <div key={i} className={`font-medium ${s.passed ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {s.score}% ({new Date(s.date).toLocaleDateString()})
                  </div>
                )) : <span className="text-slate-500">No attempts</span>}
              </div>
              <div>
                <strong className="text-slate-600 dark:text-slate-400 block mb-1">SC-900:</strong>
                {sc900Scores.length > 0 ? sc900Scores.map((s, i) => (
                  <div key={i} className={`font-medium ${s.passed ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {s.score}% ({new Date(s.date).toLocaleDateString()})
                  </div>
                )) : <span className="text-slate-500">No attempts</span>}
              </div>
              <div>
                <strong className="text-slate-600 dark:text-slate-400 block mb-1">AZ-104:</strong>
                {az104Scores.length > 0 ? az104Scores.map((s, i) => (
                  <div key={i} className={`font-medium ${s.passed ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {s.score}% ({new Date(s.date).toLocaleDateString()})
                  </div>
                )) : <span className="text-slate-500">No attempts</span>}
              </div>
              <div>
                <strong className="text-slate-600 dark:text-slate-400 block mb-1">AI-900:</strong>
                {ai900Scores.length > 0 ? ai900Scores.map((s, i) => (
                  <div key={i} className={`font-medium ${s.passed ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {s.score}% ({new Date(s.date).toLocaleDateString()})
                  </div>
                )) : <span className="text-slate-500">No attempts</span>}
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-3 max-w-sm mx-auto">
          <div className="flex items-center justify-center gap-2 mb-4">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input 
                type="checkbox" 
                checked={practiceMode} 
                onChange={(e) => setPracticeMode(e.target.checked)}
                className="w-5 h-5 rounded text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-slate-600 dark:bg-slate-700"
              />
              <span className="text-slate-700 dark:text-slate-300 font-medium">Enable Instant Feedback</span>
            </label>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Button disabled={isLoading} onClick={() => handleStart('AZ-900')} className="w-full py-4 text-lg shadow-blue-200 dark:shadow-none shadow-xl bg-blue-600 hover:bg-blue-700">
              {isLoading && examType === 'AZ-900' ? 'Loading...' : 'AZ-900 Exam'}
            </Button>
            <Button disabled={isLoading} onClick={() => handleStart('SC-900')} className="w-full py-4 text-lg shadow-purple-200 dark:shadow-none shadow-xl bg-purple-600 hover:bg-purple-700 text-white">
              {isLoading && examType === 'SC-900' ? 'Loading...' : 'SC-900 Exam'}
            </Button>
            <Button disabled={isLoading} onClick={() => handleStart('AZ-104')} className="w-full py-4 text-lg shadow-emerald-200 dark:shadow-none shadow-xl bg-emerald-600 hover:bg-emerald-700 text-white">
              {isLoading && examType === 'AZ-104' ? 'Loading...' : 'AZ-104 Exam'}
            </Button>
            <Button disabled={isLoading} onClick={() => handleStart('AI-900')} className="w-full py-4 text-lg shadow-amber-200 dark:shadow-none shadow-xl bg-amber-600 hover:bg-amber-700 text-white">
              {isLoading && examType === 'AI-900' ? 'Loading...' : 'AI-900 Exam'}
            </Button>
          </div>
          <div className="flex flex-col gap-3">
            <Button variant="secondary" onClick={() => setQuizState('about')} className="w-full py-3 mt-2">
              <Info className="w-5 h-5" /> About This App
            </Button>
          </div>
        </div>
      </section>
    </main>
    );
  };

  const renderAboutScreen = () => (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4 transition-colors duration-200">
      <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-100 dark:border-slate-700 overflow-hidden max-w-2xl w-full p-8 space-y-8">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-2">
            <Info className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">About This App</h1>
        </div>

        <div className="space-y-6 text-slate-600 dark:text-slate-300">
          <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3">Creator</h2>
            <p className="mb-4">
              This application was created by <strong>Matthew Fugel</strong> to help IT professionals prepare for Microsoft Certifications.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://www.matthewfugel.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                <ExternalLink className="w-4 h-4" /> Personal Homepage
              </a>
              <a 
                href="https://linkedin.com/in/matthewfugel" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                <ExternalLink className="w-4 h-4" /> linkedin.com/in/matthewfugel
              </a>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3">Sources & Attributions</h2>
            <p className="mb-4">
              The questions, explanations, and content provided in this application are derived from public Microsoft Learn documentation, official study guides, and community practice resources.
            </p>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-slate-800 dark:text-slate-200 mb-2">AZ-900: Microsoft Azure Fundamentals</h3>
                <ul className="list-disc list-inside space-y-1 ml-2 text-sm">
                  <li><a href="https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">Microsoft Learn: Azure Fundamentals Path</a></li>
                  <li><a href="https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">Official AZ-900 Study Guide</a></li>
                  <li><a href="https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/practice/assessment?assessment-type=practice&assessmentId=23" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">Microsoft Official Practice Assessment</a></li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-slate-800 dark:text-slate-200 mb-2">SC-900: Security, Compliance, and Identity Fundamentals</h3>
                <ul className="list-disc list-inside space-y-1 ml-2 text-sm">
                  <li><a href="https://learn.microsoft.com/en-us/training/paths/describe-concepts-of-security-compliance-identity/" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">Microsoft Learn: SC-900 Path</a></li>
                  <li><a href="https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">Official SC-900 Study Guide</a></li>
                  <li><a href="https://learn.microsoft.com/en-us/credentials/certifications/security-compliance-and-identity-fundamentals/practice/assessment?assessment-type=practice&assessmentId=49" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">Microsoft Official Practice Assessment</a></li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-slate-800 dark:text-slate-200 mb-2">AZ-104: Microsoft Azure Administrator</h3>
                <ul className="list-disc list-inside space-y-1 ml-2 text-sm">
                  <li><a href="https://learn.microsoft.com/en-us/training/paths/az-104-administrator-prerequisites/" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">Microsoft Learn: AZ-104 Path</a></li>
                  <li><a href="https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-104" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">Official AZ-104 Study Guide</a></li>
                  <li><a href="https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/practice/assessment?assessment-type=practice&assessmentId=21" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">Microsoft Official Practice Assessment</a></li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-slate-800 dark:text-slate-200 mb-2">AI-900: Microsoft Azure AI Fundamentals</h3>
                <ul className="list-disc list-inside space-y-1 ml-2 text-sm">
                  <li><a href="https://learn.microsoft.com/en-us/training/paths/get-started-with-artificial-intelligence-on-azure/" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">Microsoft Learn: AI-900 Path</a></li>
                  <li><a href="https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-900" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">Official AI-900 Study Guide</a></li>
                  <li><a href="https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-fundamentals/practice/assessment?assessment-type=practice&assessmentId=26" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">Microsoft Official Practice Assessment</a></li>
                </ul>
              </div>
            </div>

            <p className="mt-6 text-sm text-slate-500 dark:text-slate-400 italic border-t border-slate-200 dark:border-slate-700 pt-4">
              Disclaimer: This is an unofficial study tool. Microsoft, Azure, and related trademarks are the property of Microsoft Corporation. Some questions may be inspired by community resources such as ExamTopics; however, all explanations and rationales are based on official Microsoft documentation.
            </p>
          </div>
        </div>

        <div className="pt-4 flex justify-center">
          <Button onClick={() => setQuizState('start')} variant="secondary" className="w-full sm:w-auto">
            <ChevronLeft className="w-4 h-4" /> Back to Main Menu
          </Button>
        </div>
      </section>
    </main>
  );

  const renderQuizScreen = () => {
    const question = activeQuestions[currentQuestionIndex];
    const isFlagged = flaggedQuestions.has(question.id);
    const hasAnswered = userAnswers[question.id] !== undefined;
    
    // Calculate progress
    const progress = ((currentQuestionIndex + 1) / activeQuestions.length) * 100;
    const answeredCount = Object.keys(userAnswers).length;

    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col transition-colors duration-200">
        {/* Header */}
        <header className="bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 px-6 py-4 sticky top-0 z-10 shadow-sm">
          <div className="max-w-5xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-4">
              <span className="font-bold text-slate-800 dark:text-slate-100 text-lg">Question {currentQuestionIndex + 1} / {activeQuestions.length}</span>
              <span className="text-sm px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-full text-slate-600 dark:text-slate-300 font-medium">
                {question.category}
              </span>
            </div>
            <div className="flex items-center gap-4 text-slate-600 dark:text-slate-400 font-mono">
              <Clock className="w-4 h-4" />
              {formatTime(timeElapsed)}
            </div>
          </div>
          {/* Progress Bar */}
          <div className="h-1 bg-gray-100 dark:bg-slate-700 mt-4 max-w-5xl mx-auto rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-600 dark:bg-blue-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 max-w-5xl mx-auto w-full p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
          
          {/* Sidebar / Navigator */}
          <aside className="hidden md:block col-span-1 space-y-4">
            <Card className="p-4 sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto">
              <h3 className="font-bold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
                <Menu className="w-4 h-4" /> Navigator
              </h3>
              <div className="grid grid-cols-4 gap-2">
                {activeQuestions.map((q, idx) => {
                  const userAnswerIdx = userAnswers[q.id];
                  const isAnswered = userAnswerIdx !== undefined;
                  const isFlagged = flaggedQuestions.has(q.id);
                  const isCurrent = idx === currentQuestionIndex;
                  
                  let bgClass = "bg-gray-50 text-gray-500 border-gray-200 hover:bg-gray-100 dark:bg-slate-700/50 dark:text-slate-400 dark:border-slate-600 dark:hover:bg-slate-700"; // Default
                  
                  if (isAnswered) {
                    if (practiceMode) {
                      // Instant Feedback Mode
                      const isCorrect = q.options[userAnswerIdx].isCorrect;
                      if (isCorrect) {
                        bgClass = "bg-green-100 text-green-700 border-green-300 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800";
                      } else {
                        bgClass = "bg-red-100 text-red-700 border-red-300 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800";
                      }
                    } else {
                      // Standard Exam Mode
                      bgClass = "bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800";
                    }
                  }

                  // Flag Logic
                  if (isFlagged) {
                    const shouldShowFlagColor = !practiceMode || !isAnswered; 
                    if (shouldShowFlagColor) {
                      bgClass = "bg-amber-50 text-amber-600 border-amber-300 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800";
                    }
                  }

                  if (isCurrent) {
                    bgClass = "ring-2 ring-blue-600 dark:ring-blue-400 ring-offset-1 dark:ring-offset-slate-800 " + bgClass;
                  }

                  return (
                    <button
                      key={q.id}
                      onClick={() => {
                        setCurrentQuestionIndex(idx);
                        setShowExplanation(false);
                      }}
                      className={`w-full aspect-square rounded text-xs font-bold border transition-all ${bgClass}`}
                    >
                      {idx + 1}
                      {isFlagged && <span className="block w-1.5 h-1.5 bg-amber-500 rounded-full mx-auto mt-0.5"></span>}
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400 space-y-2">
                <div className="flex justify-between">
                  <span>Answered:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{answeredCount}</span>
                </div>
                <div className="flex justify-between">
                  <span>Flagged:</span>
                  <span className="font-bold text-amber-600 dark:text-amber-400">{flaggedQuestions.size}</span>
                </div>
              </div>
            </Card>
          </aside>

          {/* Question Area */}
          <article className="col-span-1 md:col-span-3 space-y-6">
            <Card className="p-6 md:p-8">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-xl md:text-2xl font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
                  {question.question}
                </h2>
                <button 
                  onClick={toggleFlag}
                  className={`flex flex-col items-center gap-1 min-w-[60px] ${isFlagged ? 'text-amber-500' : 'text-slate-300 hover:text-slate-400 dark:text-slate-600 dark:hover:text-slate-500'}`}
                >
                  <Flag className={`w-6 h-6 ${isFlagged ? 'fill-current' : ''}`} />
                  <span className="text-xs font-medium">{isFlagged ? 'Flagged' : 'Flag'}</span>
                </button>
              </div>

              <div className="space-y-3">
                {question.options.map((option, idx) => {
                  const isSelected = userAnswers[question.id] === idx;
                  let optionClass = "border-2 border-gray-100 hover:border-blue-200 hover:bg-blue-50 dark:border-slate-700 dark:hover:border-blue-800 dark:hover:bg-blue-900/20";
                  
                  // Styling logic
                  if (isSelected) {
                    optionClass = "border-2 border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-900/30 dark:text-blue-300";
                  }
                  
                  // Practice Mode Immediate Feedback
                  if (practiceMode && hasAnswered) {
                     if (option.isCorrect) {
                       optionClass = "border-2 border-green-500 bg-green-50 text-green-800 dark:border-green-500 dark:bg-green-900/30 dark:text-green-300";
                     } else if (isSelected && !option.isCorrect) {
                       optionClass = "border-2 border-red-500 bg-red-50 text-red-800 dark:border-red-500 dark:bg-red-900/30 dark:text-red-300";
                     } else {
                       optionClass = "opacity-50 border-gray-100 dark:border-slate-700";
                     }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(idx)}
                      disabled={practiceMode && hasAnswered}
                      className={`w-full text-left p-4 rounded-lg transition-all flex items-start gap-3 ${optionClass}`}
                    >
                      <div className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center shrink-0 
                        ${isSelected ? 'border-blue-600 bg-blue-600 text-white dark:border-blue-500 dark:bg-blue-500' : 'border-gray-300 dark:border-slate-600 text-transparent'}`}
                      >
                        <div className="w-2 h-2 bg-white rounded-full" />
                      </div>
                      <span className="text-base dark:text-slate-200">{option.text}</span>
                    </button>
                  );
                })}
              </div>

              {/* Practice Mode Feedback */}
              {practiceMode && showExplanation && (
                <div className={`mt-6 p-4 rounded-lg border-l-4 ${question.options[userAnswers[question.id]]?.isCorrect ? 'bg-green-50 border-green-500 dark:bg-green-900/20 dark:border-green-500' : 'bg-red-50 border-red-500 dark:bg-red-900/20 dark:border-red-500'}`}>
                  <h4 className="font-bold mb-1 flex items-center gap-2 dark:text-slate-200">
                    {question.options[userAnswers[question.id]]?.isCorrect ? (
                      <><CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" /> Correct</>
                    ) : (
                      <><XCircle className="w-5 h-5 text-red-600 dark:text-red-400" /> Incorrect</>
                    )}
                  </h4>
                  <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                    {question.options.find(o => o.isCorrect)?.rationale}
                  </p>
                </div>
              )}
            </Card>

            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex gap-2 w-full sm:w-auto">
                <Button variant="secondary" onClick={prevQuestion} disabled={currentQuestionIndex === 0} className="flex-1 sm:flex-none">
                  <ChevronLeft className="w-4 h-4" /> Previous
                </Button>
                
                {currentQuestionIndex === activeQuestions.length - 1 ? (
                  <Button variant="primary" onClick={handleEndQuiz} className="bg-green-600 hover:bg-green-700 flex-1 sm:flex-none">
                    Submit Exam
                  </Button>
                ) : (
                  <Button variant="primary" onClick={nextQuestion} className="flex-1 sm:flex-none">
                    Next <ChevronRight className="w-4 h-4" />
                  </Button>
                )}
              </div>
              
              <div className="flex gap-2 w-full sm:w-auto">
                <Button variant="outline" onClick={handleEndQuiz} className="flex-1 sm:flex-none text-sm">
                  End & Show Results
                </Button>
                <Button variant="danger" onClick={() => setQuizState('start')} className="flex-1 sm:flex-none text-sm">
                  Exit to Menu
                </Button>
              </div>
            </div>
          </article>
        </main>
      </div>
    );
  };

  const renderResultScreen = () => {
    const score = calculateScore();
    const passed = score >= 80;

    const filteredQuestions = activeQuestions.filter(q => {
      if (filter === 'incorrect') return !q.options[userAnswers[q.id]]?.isCorrect;
      if (filter === 'flagged') return flaggedQuestions.has(q.id);
      return true;
    });

    return (
      <main className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col md:flex-row transition-colors duration-200">
        
        {/* Results Sidebar (Navigator with Color Coding) */}
        <aside className="hidden md:block w-72 bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-slate-700 p-6 h-screen sticky top-0 overflow-y-auto">
          <h3 className="font-bold text-slate-700 dark:text-slate-300 mb-4 flex items-center gap-2">
            <Menu className="w-4 h-4" /> Question Review
          </h3>
          <div className="grid grid-cols-4 gap-2">
            {activeQuestions.map((q, idx) => {
              const userAnswerIdx = userAnswers[q.id];
              const isCorrect = userAnswerIdx !== undefined && q.options[userAnswerIdx].isCorrect;
              const isWrong = userAnswerIdx !== undefined && !isCorrect;
              const isFlagged = flaggedQuestions.has(q.id);
              
              let bgClass = "bg-gray-100 text-gray-400 border-gray-200 dark:bg-slate-700 dark:text-slate-500 dark:border-slate-600"; 
              if (isCorrect) bgClass = "bg-green-100 text-green-700 border-green-300 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800";
              if (isWrong) bgClass = "bg-red-100 text-red-700 border-red-300 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800";
              if (isFlagged && !userAnswerIdx) bgClass = "bg-amber-100 text-amber-700 border-amber-300 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800";
              
              return (
                <div
                  key={q.id}
                  className={`aspect-square rounded flex items-center justify-center text-xs font-bold border relative ${bgClass}`}
                  title={`Question ${idx + 1}`}
                >
                  {idx + 1}
                  {isFlagged && <div className="absolute top-0 right-1 w-1.5 h-1.5 bg-amber-500 rounded-full" />}
                </div>
              );
            })}
          </div>
          <div className="mt-6 space-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
             <div className="flex items-center gap-2">
               <div className="w-3 h-3 bg-green-100 border border-green-300 dark:bg-green-900/30 dark:border-green-800 rounded"></div> Correct
             </div>
             <div className="flex items-center gap-2">
               <div className="w-3 h-3 bg-red-100 border border-red-300 dark:bg-red-900/30 dark:border-red-800 rounded"></div> Incorrect
             </div>
             <div className="flex items-center gap-2">
               <div className="w-3 h-3 bg-gray-100 border border-gray-200 dark:bg-slate-700 dark:border-slate-600 rounded"></div> Unanswered
             </div>
          </div>
        </aside>

        {/* Main Result Content */}
        <section className="flex-1 p-6 md:p-12 overflow-y-auto">
          <div className="max-w-4xl mx-auto space-y-8">
            
            {/* Score Card */}
            <Card className="p-8 text-center bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-800/50">
              <h2 className="text-2xl font-bold text-slate-700 dark:text-slate-200 mb-6">Assessment Results</h2>
              <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-8">
                <div className="relative w-40 h-40 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-gray-100 dark:text-slate-700" />
                    <circle 
                      cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" 
                      className={passed ? "text-green-500" : "text-red-500"}
                      strokeDasharray={440}
                      strokeDashoffset={440 - (440 * score) / 100}
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-4xl font-bold text-slate-800 dark:text-slate-100">{score}%</span>
                  </div>
                </div>
                <div className="text-left space-y-2">
                  <div className="text-lg font-medium dark:text-slate-200">Status: 
                    <span className={`ml-2 px-3 py-1 rounded-full text-sm ${passed ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                      {passed ? 'PASSED' : 'FAILED'}
                    </span>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400">Passing score required: 80%</p>
                  <p className="text-slate-500 dark:text-slate-400">Time taken: {formatTime(timeElapsed)}</p>
                </div>
              </div>
              
              <div className="flex gap-4 justify-center">
                <Button onClick={() => handleStart(examType!)} variant="primary">
                  <RotateCcw className="w-4 h-4" /> Retake Exam (Shuffled)
                </Button>
                <Button onClick={() => setQuizState('start')} variant="secondary">
                  <Menu className="w-4 h-4" /> Main Menu
                </Button>
              </div>
            </Card>

            {/* NEW: Category Breakdown Section */}
            <section>
              <h3 className="text-xl font-bold text-slate-700 dark:text-slate-300 mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-500" /> Category Performance
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {categoryStats.map(stat => (
                  <Card key={stat.name} className="p-4 flex flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-700 dark:text-slate-200 text-sm">{stat.name}</span>
                      <span className={`text-sm font-bold ${
                        stat.percent >= 80 ? 'text-green-600 dark:text-green-400' : 
                        stat.percent >= 60 ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400'
                      }`}>
                        {stat.percent}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          stat.percent >= 80 ? 'bg-green-500' : 
                          stat.percent >= 60 ? 'bg-amber-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${stat.percent}%` }}
                      />
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 text-right">
                      {stat.correct} / {stat.total} correct
                    </div>
                  </Card>
                ))}
              </div>
            </section>

            {/* Detailed Review List */}
            <section className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-slate-700 dark:text-slate-300">Detailed Review</h3>
                <div className="flex gap-2 bg-white dark:bg-slate-800 p-1 rounded-lg border border-gray-200 dark:border-slate-700">
                  {['all', 'incorrect', 'flagged'].map(f => (
                    <button
                      key={f}
                      onClick={() => setFilter(f as any)}
                      className={`px-4 py-1.5 rounded-md text-sm font-medium capitalize transition-all ${filter === f ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-400' : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {filteredQuestions.length === 0 ? (
                  <div className="text-center py-12 text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-800 rounded-lg border border-dashed border-gray-300 dark:border-slate-700">
                    No questions match this filter.
                  </div>
                ) : (
                  filteredQuestions.map((q, idx) => {
                    const userAnswerIdx = userAnswers[q.id];
                    const isCorrect = q.options[userAnswerIdx]?.isCorrect;
                    const correctOption = q.options.find(o => o.isCorrect);
                    const userOption = q.options[userAnswerIdx];

                    return (
                      <article key={q.id} className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-100 dark:border-slate-700 overflow-hidden p-6 border-l-4 border-l-transparent">
                        <div className="flex items-start gap-4">
                          <div className="mt-1">
                            {isCorrect ? (
                              <CheckCircle className="w-6 h-6 text-green-500" />
                            ) : (
                              <XCircle className="w-6 h-6 text-red-500" />
                            )}
                          </div>
                          <div className="flex-1 space-y-3">
                            <div className="flex justify-between items-start">
                              <h4 className="font-semibold text-slate-800 dark:text-slate-100 text-lg">
                                {q.question}
                              </h4>
                              {flaggedQuestions.has(q.id) && <Flag className="w-5 h-5 text-amber-500 shrink-0" />}
                            </div>

                            {/* Options Review */}
                            <div className="grid grid-cols-1 gap-2 mt-4 text-sm">
                              <div className={`p-3 rounded border ${isCorrect ? 'bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-300' : 'bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-300'}`}>
                                <span className="font-bold mr-2">Your Answer:</span>
                                {userOption ? userOption.text : "Skipped"}
                              </div>
                              {!isCorrect && (
                                <div className="p-3 rounded border bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-300">
                                  <span className="font-bold mr-2">Correct Answer:</span>
                                  {correctOption?.text}
                                </div>
                              )}
                            </div>

                            {/* Rationale */}
                            <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg text-slate-600 dark:text-slate-400 text-sm leading-relaxed mt-2">
                              <strong className="block text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
                                <AlertCircle className="w-4 h-4" /> Explanation:
                              </strong>
                              {correctOption?.rationale}
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            </section>
          </div>
        </section>
      </main>
    );
  };

  // --- Main Render ---
  return (
    <div className="font-sans text-slate-900 dark:text-slate-100 bg-slate-100 dark:bg-slate-900 min-h-screen transition-colors duration-200">
      {/* Global Dark Mode Toggle */}
      <div className="fixed top-4 right-4 z-50">
        <button 
          onClick={toggleDarkMode}
          className="p-2 rounded-full bg-white dark:bg-slate-800 shadow-md border border-gray-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
          title={darkReaderActive ? "Dark Reader is active" : "Toggle Dark Mode"}
        >
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>

      {quizState === 'start' && renderStartScreen()}
      {quizState === 'about' && renderAboutScreen()}
      {quizState === 'active' && renderQuizScreen()}
      {quizState === 'review' && renderResultScreen()}
    </div>
  );
}