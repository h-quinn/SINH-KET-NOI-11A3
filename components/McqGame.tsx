
import React, { useState } from 'react';
import type { MCQQuestion, ReportData } from '../types';
import { XCircleIcon, CheckCircleIcon } from './Icons';

interface McqGameProps {
  gameData: MCQQuestion[];
  onGameEnd: (report: ReportData) => void;
}

export const McqGame: React.FC<McqGameProps> = ({ gameData, onGameEnd }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswerSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    setIsAnswered(true);
    if (index === gameData[currentQuestionIndex].correctAnswerIndex) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < gameData.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      // Game over
      const totalQuestions = gameData.length;
      const correctAnswers = score;
      const incorrectAnswers = totalQuestions - correctAnswers;
      const accuracy = (correctAnswers / totalQuestions) * 100;

      let feedback = 'Bạn đã làm rất tốt!';
      if (accuracy < 50) {
        feedback = 'Kiến thức về hô hấp của bạn cần củng cố thêm. Hãy xem lại các cơ chế hô hấp nhé!';
      } else if (accuracy < 80) {
        feedback = 'Khá tốt! Bạn đã nắm được phần lớn kiến thức, chỉ cần xem lại một vài chi tiết nhỏ.';
      }
      
      onGameEnd({
        lessonId: 9,
        totalQuestions,
        correctAnswers,
        incorrectAnswers,
        accuracy,
        feedback,
      });
    }
  };

  const currentQuestion = gameData[currentQuestionIndex];

  return (
    <div className="p-4 sm:p-8 max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8">
        <h2 className="text-center text-2xl font-bold mb-2 text-purple-800">Trắc nghiệm nhanh: Hô hấp ở động vật</h2>
        <div className="text-center text-gray-500 mb-6">Câu {currentQuestionIndex + 1} / {gameData.length}</div>
        
        <div className="mb-6 bg-violet-50 p-4 rounded-lg">
          <p className="text-lg font-semibold text-gray-800 text-center">{currentQuestion.question}</p>
        </div>

        <div className="space-y-3">
          {currentQuestion.options.map((option, index) => {
            const isCorrect = index === currentQuestion.correctAnswerIndex;
            const isSelected = index === selectedAnswer;
            let buttonClass = 'w-full text-left p-4 rounded-lg border-2 transition-all duration-300 transform hover:scale-105';
            
            if (isAnswered) {
              if (isCorrect) {
                buttonClass += ' bg-green-100 border-green-500 text-green-800 font-bold';
              } else if (isSelected && !isCorrect) {
                buttonClass += ' bg-red-100 border-red-500 text-red-800';
              } else {
                buttonClass += ' bg-gray-100 border-gray-300 opacity-70';
              }
            } else {
              buttonClass += ' bg-white border-gray-300 hover:bg-violet-50 hover:border-violet-400';
            }

            return (
              <button key={index} onClick={() => handleAnswerSelect(index)} className={buttonClass} disabled={isAnswered}>
                <span className={`mr-2 font-bold`}>{String.fromCharCode(65 + index)}.</span> {option}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="mt-6 p-4 rounded-lg bg-blue-50 border border-blue-200">
            {selectedAnswer === currentQuestion.correctAnswerIndex ? (
               <div className="flex items-center text-green-700">
                   <CheckCircleIcon /> <p className="ml-2 font-bold">Chính xác!</p>
               </div>
            ) : (
                <div className="flex items-center text-red-700">
                    <XCircleIcon /> <p className="ml-2 font-bold">Chưa đúng.</p>
                </div>
            )}
            <p className="mt-2 text-gray-700">{currentQuestion.explanation}</p>
          </div>
        )}

        <div className="mt-8 text-right">
          <button 
            onClick={handleNext}
            disabled={!isAnswered}
            className="px-8 py-3 bg-gradient-to-r from-purple-600 to-violet-700 text-white font-bold rounded-full shadow-lg hover:scale-105 transform transition-transform disabled:bg-gray-400 disabled:scale-100"
          >
            {currentQuestionIndex < gameData.length - 1 ? 'Câu tiếp theo' : 'Hoàn thành'}
          </button>
        </div>
      </div>
    </div>
  );
};
