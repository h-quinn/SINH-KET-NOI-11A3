
import React from 'react';
import { lessons } from '../data/lessons';

interface SummaryViewProps {}

const SummaryItem: React.FC<{ title: string, content: string }> = ({ title, content }) => (
    <div className="bg-white p-4 rounded-lg shadow-sm">
        <h4 className="font-bold text-violet-700">{title}</h4>
        <p className="text-gray-600 mt-1">{content}</p>
    </div>
)

export const SummaryView: React.FC<SummaryViewProps> = () => {
  return (
    <div className="p-4 sm:p-8 max-w-5xl mx-auto">
      <header className="mb-8 p-6 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-xl shadow-lg text-center">
        <h1 className="text-3xl font-bold">Tổng hợp kiến thức cốt lõi</h1>
        <p className="mt-1">Dinh dưỡng, Hô hấp và Tuần hoàn ở động vật</p>
      </header>

      <main className="space-y-8">
        {lessons.map(lesson => (
          <div key={lesson.id} className="bg-violet-50 p-6 rounded-xl border border-violet-200">
            <h2 className="text-2xl font-semibold text-purple-800 mb-4">{lesson.title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <SummaryItem title={lesson.sections.concept.title} content={lesson.sections.concept.content.map(c => c.replace(/<[^>]*>/g, '').replace(/\*\*/g, '')).join(' ')} />
                <SummaryItem title={lesson.sections.mechanism.title} content={lesson.sections.mechanism.content.map(c => c.replace(/<[^>]*>/g, '').replace(/\*\*/g, '')).join(' ')} />
                <SummaryItem title={lesson.sections.application.title} content={lesson.sections.application.content.map(c => c.replace(/<[^>]*>/g, '').replace(/\*\*/g, '')).join(' ')} />
            </div>
          </div>
        ))}
      </main>
    </div>
  );
};
