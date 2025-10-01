
import React, { useState, useMemo } from 'react';
import type { Lesson, View } from '../types';
import { searchWithGemini } from '../services/geminiService';
import { lessons } from '../data/lessons';
import { BookOpenIcon, PuzzleIcon, SparklesIcon } from './Icons';

interface LessonViewProps {
  lesson: Lesson;
  setView: (view: View) => void;
}

const allLessonsContext = lessons
  .map(l => `Bài ${l.id}: ${l.title}\n` + Object.values(l.sections).map(s => `${s.title}\n${s.content.join('\n')}`).join('\n\n'))
  .join('\n\n---\n\n');

export const LessonView: React.FC<LessonViewProps> = ({ lesson, setView }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResult, setSearchResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    setIsLoading(true);
    setSearchResult('');
    const result = await searchWithGemini(searchTerm, allLessonsContext);
    setSearchResult(result);
    setIsLoading(false);
  };

  const formattedResult = useMemo(() => {
    return searchResult.split('\n').map((line, index) => {
        if (line.startsWith('**') && line.endsWith('**')) {
            // FIX: Replaced `replaceAll` with `replace` and a global regex for wider compatibility.
            return <p key={index} className="font-bold my-2">{line.replace(/\*\*/g, '')}</p>;
        }
        if (line.startsWith('* ')) {
            return <li key={index} className="ml-4 list-disc">{line.substring(2)}</li>;
        }
        return <p key={index} className="my-1">{line}</p>;
    });
  }, [searchResult]);

  return (
    <div className="p-4 sm:p-8 max-w-5xl mx-auto">
      <header className="mb-8 p-6 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold">{lesson.title}</h1>
      </header>
      
      <div className="mb-8">
        <form onSubmit={handleSearch} className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Hỏi AI về kiến thức trong bài 8, 9, 10..."
            className="w-full px-4 py-3 pr-20 rounded-full border-2 border-gray-200 focus:ring-2 focus:ring-violet-400 focus:border-transparent transition-shadow"
          />
          <button type="submit" disabled={isLoading} className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-violet-600 text-white rounded-full hover:bg-violet-700 disabled:bg-violet-300 transition-colors flex items-center">
            <SparklesIcon />
            <span className="ml-1 hidden sm:inline">{isLoading ? 'Đang hỏi...' : 'Hỏi AI'}</span>
          </button>
        </form>
        {isLoading && <div className="mt-4 text-center text-gray-600">AI đang suy nghĩ...</div>}
        {searchResult && (
          <div className="mt-4 p-4 bg-violet-50 border border-violet-200 rounded-lg">
            <h3 className="font-bold text-violet-800">Câu trả lời từ AI:</h3>
            <div className="prose prose-sm max-w-none mt-2 text-gray-700">{formattedResult}</div>
          </div>
        )}
      </div>

      <main className="bg-white p-6 rounded-xl shadow-md">
        {Object.values(lesson.sections).map(section => (
          <div key={section.title} className="mb-6">
            <h2 className="text-2xl font-semibold text-purple-700 border-b-2 border-purple-200 pb-2 mb-3">{section.title}</h2>
            <ul className="space-y-2">
              {section.content.map((point, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-purple-500 mr-2 mt-1">◆</span>
                  <p className="text-gray-700 flex-1" dangerouslySetInnerHTML={{ __html: point.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}></p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </main>

      <footer className="mt-8 text-center">
        <button
          onClick={() => setView(`game${lesson.id}` as View)}
          className="px-8 py-3 bg-gradient-to-r from-purple-600 to-violet-700 text-white font-bold rounded-full shadow-lg hover:scale-105 transform transition-transform flex items-center justify-center mx-auto"
        >
          <PuzzleIcon />
          <span className="ml-2">Bắt đầu ôn tập!</span>
        </button>
      </footer>
    </div>
  );
};
