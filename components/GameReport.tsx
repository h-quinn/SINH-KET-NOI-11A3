
import React from 'react';
import type { ReportData, View } from '../types';
import { lessons } from '../data/lessons';

interface GameReportProps {
  report: ReportData;
  setView: (view: View) => void;
}

const getNextLessonId = (currentId: number): number | null => {
    const currentIndex = lessons.findIndex(l => l.id === currentId);
    if(currentIndex !== -1 && currentIndex < lessons.length - 1) {
        return lessons[currentIndex + 1].id;
    }
    return null;
}

export const GameReport: React.FC<GameReportProps> = ({ report, setView }) => {
  const { lessonId, totalQuestions, correctAnswers, incorrectAnswers, accuracy, feedback } = report;
  const lessonTitle = lessons.find(l => l.id === lessonId)?.title || '';
  const nextLessonId = getNextLessonId(lessonId);

  const accuracyColor = accuracy >= 80 ? 'text-green-500' : accuracy >= 50 ? 'text-yellow-500' : 'text-red-500';

  return (
    <div className="p-4 sm:p-8 max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
        <header className="p-6 bg-gradient-to-r from-violet-500 to-purple-600 text-white text-center">
          <h2 className="text-3xl font-bold">Kết quả ôn tập</h2>
          <p className="text-lg opacity-90">{lessonTitle}</p>
        </header>

        <main className="p-8">
          <div className="text-center mb-8">
            <div className={`text-7xl font-extrabold ${accuracyColor}`}>{accuracy.toFixed(0)}%</div>
            <p className="text-gray-600 font-medium">Độ chính xác</p>
          </div>
          <div className="grid grid-cols-2 gap-4 text-center mb-8">
            <div className="bg-green-100 p-4 rounded-lg">
              <div className="text-3xl font-bold text-green-700">{correctAnswers}</div>
              <p className="text-sm font-semibold text-green-800">Số câu đúng</p>
            </div>
            <div className="bg-red-100 p-4 rounded-lg">
              <div className="text-3xl font-bold text-red-700">{incorrectAnswers}</div>
              <p className="text-sm font-semibold text-red-800">Số câu sai</p>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h3 className="font-bold text-blue-800">Nhận xét:</h3>
            <p className="mt-1 text-gray-700">{feedback}</p>
          </div>
        </main>
        
        <footer className="p-6 bg-gray-50 flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => setView(`lesson${lessonId}` as View)}
            className="px-6 py-2 bg-gray-200 text-gray-800 font-semibold rounded-full hover:bg-gray-300 transition"
          >
            Ôn lại bài học
          </button>
          {nextLessonId ? (
            <button 
                onClick={() => setView(`lesson${nextLessonId}` as View)}
                className="px-6 py-2 bg-purple-600 text-white font-semibold rounded-full hover:bg-purple-700 transition"
            >
                Bài tiếp theo
            </button>
          ) : (
             <button 
                onClick={() => setView('summary')}
                className="px-6 py-2 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition"
            >
                Xem tổng kết
            </button>
          )}
        </footer>
      </div>
    </div>
  );
};
