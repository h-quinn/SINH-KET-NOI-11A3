
import React from 'react';
import type { View } from '../types';
import { lessons } from '../data/lessons';
import { BookOpenIcon, PuzzleIcon } from './Icons';

interface HomeScreenProps {
  setView: (view: View) => void;
  completedLessons: Set<number>;
}

const LessonCard: React.FC<{ lesson: typeof lessons[0]; isCompleted: boolean; onSelect: (view: View) => void; }> = ({ lesson, isCompleted, onSelect }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
      <div className={`p-6 bg-gradient-to-r from-violet-500 to-purple-600 text-white`}>
        <h3 className="text-xl font-bold">{lesson.title}</h3>
        <p className="text-sm opacity-80">Sách Kết Nối Tri Thức</p>
      </div>
      <div className="p-6">
        <p className="text-gray-600 mb-4 h-20 overflow-hidden">{Object.values(lesson.sections).map(s => s.content[0]).join(' ').substring(0, 100) + '...'}</p>
        <div className="flex space-x-2">
          <button
            onClick={() => onSelect(`lesson${lesson.id}` as View)}
            className="flex-1 flex items-center justify-center px-4 py-2 bg-violet-100 text-violet-700 font-semibold rounded-lg hover:bg-violet-200 transition-colors"
          >
            <BookOpenIcon />
            <span className="ml-2">Đọc bài</span>
          </button>
          <button
            onClick={() => onSelect(`game${lesson.id}` as View)}
            className="flex-1 flex items-center justify-center px-4 py-2 bg-purple-100 text-purple-700 font-semibold rounded-lg hover:bg-purple-200 transition-colors"
          >
            <PuzzleIcon />
            <span className="ml-2">Ôn tập</span>
          </button>
        </div>
        {isCompleted && (
          <div className="mt-4 text-center text-sm font-medium text-green-600 bg-green-100 py-1 rounded-full">
            Đã hoàn thành!
          </div>
        )}
      </div>
    </div>
  );
};

export const HomeScreen: React.FC<HomeScreenProps> = ({ setView, completedLessons }) => {
  const allCompleted = completedLessons.size === lessons.length;
  return (
    <div className="min-h-screen bg-violet-50 p-4 sm:p-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800">Chào mừng đến với</h1>
        <h2 className="text-5xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-purple-700">Ôn Tập Sinh Học 11</h2>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Khám phá kiến thức trọng tâm các bài 8, 9, 10 và thử sức với các trò chơi ôn tập thú vị!
        </p>
      </header>
      <main>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {lessons.map(lesson => (
            <LessonCard 
              key={lesson.id} 
              lesson={lesson} 
              isCompleted={completedLessons.has(lesson.id)}
              onSelect={setView} 
            />
          ))}
        </div>
        {allCompleted && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setView('summary')}
              className="px-8 py-3 bg-gradient-to-r from-green-500 to-teal-500 text-white font-bold rounded-full shadow-lg hover:scale-105 transform transition-transform"
            >
              Xem Tổng Hợp Kiến Thức
            </button>
          </div>
        )}
      </main>
    </div>
  );
};
