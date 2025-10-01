
import React, { useState, useEffect } from 'react';
import type { FillInQuestion, ReportData } from '../types';
import { XCircleIcon, CheckCircleIcon } from './Icons';

interface FillInBlankGameProps {
  gameData: FillInQuestion[];
  onGameEnd: (report: ReportData) => void;
}

export const FillInBlankGame: React.FC<FillInBlankGameProps> = ({ gameData, onGameEnd }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState<string | boolean | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [shuffledQuestions, setShuffledQuestions] = useState<FillInQuestion[]>([]);

  useEffect(() => {
    setShuffledQuestions([...gameData].sort(() => Math.random() - 0.5));
  }, [gameData]);

  if (shuffledQuestions.length === 0) {
    return <div>Đang tải trò chơi...</div>;
  }
  
  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  
  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (userAnswer === null || userAnswer === '') return;

    let isCorrect = false;
    if (typeof userAnswer === 'string') {
        isCorrect = userAnswer.trim().toLowerCase() === String(currentQuestion.answer).toLowerCase();
    } else {
        isCorrect = userAnswer === currentQuestion.answer;
    }
    
    if (isCorrect) {
      setScore(score + 1);
    }
    setIsAnswered(true);
  };

  const handleNext = () => {
    if (currentQuestionIndex < shuffledQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setUserAnswer(null);
      setIsAnswered(false);
    } else {
      const totalQuestions = shuffledQuestions.length;
      const accuracy = (score / totalQuestions) * 100;
      let feedback = 'Xuất sắc! Bạn rất am hiểu về hệ tuần hoàn.';
      if (accuracy < 50) {
        feedback = 'Bạn cần xem lại các khái niệm cơ bản về hệ tuần hoàn, đặc biệt là sự khác biệt giữa các loại hệ tuần hoàn.';
      } else if (accuracy < 80) {
        feedback = 'Tốt lắm! Hãy chú ý hơn đến các thuật ngữ và con số cụ thể để đạt điểm tối đa nhé.';
      }
      
      onGameEnd({
        lessonId: 10,
        totalQuestions,
        correctAnswers: score,
        incorrectAnswers: totalQuestions - score,
        accuracy,
        feedback,
      });
    }
  };

  const renderQuestion = () => {
    if (currentQuestion.type === 'true-false') {
      return (
        <div className="space-x-4">
          <button onClick={() => setUserAnswer(true)} disabled={isAnswered} className={`px-8 py-3 rounded-lg font-bold text-lg transition ${userAnswer === true ? 'bg-blue-500 text-white ring-2 ring-blue-300' : 'bg-blue-100 text-blue-800 hover:bg-blue-200'}`}>Đúng</button>
          <button onClick={() => setUserAnswer(false)} disabled={isAnswered} className={`px-8 py-3 rounded-lg font-bold text-lg transition ${userAnswer === false ? 'bg-red-500 text-white ring-2 ring-red-300' : 'bg-red-100 text-red-800 hover:bg-red-200'}`}>Sai</button>
        </div>
      );
    }
    
    if (currentQuestion.type === 'fill-blank') {
      const parts = currentQuestion.question.split('_____');
      return (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-2">
          <span>{parts[0]}</span>
          <input 
            type="text"
            value={typeof userAnswer === 'string' ? userAnswer : ''}
            onChange={(e) => setUserAnswer(e.target.value)}
            disabled={isAnswered}
            className="w-32 text-center p-2 border-b-2 border-purple-400 focus:outline-none focus:border-purple-600 bg-transparent"
          />
          <span>{parts[1]}</span>
        </form>
      );
    }
  };

  return (
    <div className="p-4 sm:p-8 max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8">
        <h2 className="text-center text-2xl font-bold mb-2 text-purple-800">Điền khuyết & Đúng/Sai: Tuần hoàn ở động vật</h2>
        <div className="text-center text-gray-500 mb-6">Câu {currentQuestionIndex + 1} / {shuffledQuestions.length}</div>
        
        <div className="mb-6 bg-violet-50 p-4 rounded-lg min-h-[100px] flex items-center justify-center">
          <p className="text-lg font-semibold text-gray-800 text-center">{currentQuestion.question.replace('_____', '...')}</p>
        </div>

        <div className="flex items-center justify-center my-6 text-xl">
            {renderQuestion()}
        </div>

        {isAnswered && (
          <div className="mt-6 p-4 rounded-lg bg-blue-50 border border-blue-200">
            { ((typeof userAnswer === 'string' && userAnswer.trim().toLowerCase() === String(currentQuestion.answer).toLowerCase()) || (userAnswer === currentQuestion.answer)) ? (
               <div className="flex items-center text-green-700">
                   <CheckCircleIcon /> <p className="ml-2 font-bold">Chính xác!</p>
               </div>
            ) : (
                <div className="flex items-center text-red-700">
                    <XCircleIcon /> <p className="ml-2 font-bold">Chưa đúng. Đáp án là: {String(currentQuestion.answer)}</p>
                </div>
            )}
            {currentQuestion.explanation && <p className="mt-2 text-gray-700">{currentQuestion.explanation}</p>}
          </div>
        )}

        <div className="mt-8 text-center">
          {!isAnswered ? (
            <button onClick={() => handleSubmit()} disabled={userAnswer === null || userAnswer === ''} className="px-8 py-3 bg-gradient-to-r from-purple-600 to-violet-700 text-white font-bold rounded-full shadow-lg hover:scale-105 transform transition-transform disabled:bg-gray-400 disabled:scale-100">
              Kiểm tra
            </button>
          ) : (
            <button onClick={handleNext} className="px-8 py-3 bg-gradient-to-r from-green-500 to-teal-500 text-white font-bold rounded-full shadow-lg hover:scale-105 transform transition-transform">
              {currentQuestionIndex < shuffledQuestions.length - 1 ? 'Câu tiếp theo' : 'Xem kết quả'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
