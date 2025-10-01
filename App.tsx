
import React, { useState, useCallback, useMemo } from 'react';
import type { View, ReportData, Lesson } from './types';
import { lessons } from './data/lessons';
import { games } from './data/games';
import { HomeScreen } from './components/HomeScreen';
import { LessonView } from './components/LessonView';
import { CrosswordGame } from './components/CrosswordGame';
import { McqGame } from './components/McqGame';
import { FillInBlankGame } from './components/FillInBlankGame';
import { GameReport } from './components/GameReport';
import { SummaryView } from './components/SummaryView';
import { HomeIcon, DocumentTextIcon } from './components/Icons';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [lastReport, setLastReport] = useState<ReportData | null>(null);
  const [completedLessons, setCompletedLessons] = useState<Set<number>>(new Set());

  const handleGameEnd = useCallback((report: ReportData) => {
    setLastReport(report);
    if (report.accuracy >= 50) {
      setCompletedLessons(prev => new Set(prev).add(report.lessonId));
    }
    setView(`report${report.lessonId}` as View);
  }, []);
  
  const currentLesson = useMemo<Lesson | undefined>(() => {
    const lessonIdStr = view.match(/\d+/)?.[0];
    if (lessonIdStr) {
      const lessonId = parseInt(lessonIdStr, 10);
      return lessons.find(l => l.id === lessonId);
    }
    return undefined;
  }, [view]);

  const renderView = () => {
    switch (view) {
      case 'home':
        return <HomeScreen setView={setView} completedLessons={completedLessons} />;
      case 'lesson8':
      case 'lesson9':
      case 'lesson10':
        if (currentLesson) return <LessonView lesson={currentLesson} setView={setView} />;
        return null;
      case 'game8':
        return <CrosswordGame gameData={games[8]} onGameEnd={handleGameEnd} />;
      case 'game9':
        return <McqGame gameData={games[9]} onGameEnd={handleGameEnd} />;
      case 'game10':
        return <FillInBlankGame gameData={games[10]} onGameEnd={handleGameEnd} />;
      case 'report8':
      case 'report9':
      case 'report10':
        if (lastReport) return <GameReport report={lastReport} setView={setView} />;
        return null;
      case 'summary':
        return <SummaryView />;
      default:
        return <HomeScreen setView={setView} completedLessons={completedLessons} />;
    }
  };
  
  const showNav = view !== 'home';

  return (
    <div className="font-sans antialiased text-gray-900 bg-slate-50 min-h-screen">
      {showNav && (
        <nav className="sticky top-0 bg-white/70 backdrop-blur-md shadow-sm z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
                <div className="flex-shrink-0 text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-purple-700">
                    Sinh Học 11
                </div>
                <div className="flex items-center space-x-4">
                  <button onClick={() => setView('home')} className="flex items-center text-gray-600 hover:text-purple-700 transition-colors">
                      <HomeIcon />
                      <span className="ml-2 hidden sm:inline">Trang chủ</span>
                  </button>
                  {completedLessons.size === lessons.length && (
                    <button onClick={() => setView('summary')} className="flex items-center text-gray-600 hover:text-purple-700 transition-colors">
                      <DocumentTextIcon />
                      <span className="ml-2 hidden sm:inline">Tổng kết</span>
                    </button>
                  )}
                </div>
            </div>
          </div>
        </nav>
      )}
      <div className={showNav ? "pt-4" : ""}>
        {renderView()}
      </div>
    </div>
  );
};

export default App;
