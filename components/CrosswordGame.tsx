
import React, { useState, useRef, useEffect, useCallback } from 'react';
import type { CrosswordData, ReportData } from '../types';

interface CrosswordGameProps {
  gameData: CrosswordData;
  onGameEnd: (report: ReportData) => void;
}

export const CrosswordGame: React.FC<CrosswordGameProps> = ({ gameData, onGameEnd }) => {
  const { rows, cols, clues, mainKeywordPosition } = gameData;
  const initialGrid = Array(rows).fill(null).map(() => Array(cols).fill(''));
  const initialCorrectness = Array(rows).fill(null).map(() => Array(cols).fill(null));
  
  const [grid, setGrid] = useState(initialGrid);
  const [correctness, setCorrectness] = useState<((boolean | null)[])[]>(initialCorrectness);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const inputRefs = useRef<(HTMLInputElement | null)[][]>(Array(rows).fill(null).map(() => Array(cols).fill(null)));

  const clueMap = new Map<string, { answer: string; direction: 'across' | 'down' }>();
  clues.forEach(clue => {
    for (let i = 0; i < clue.answer.length; i++) {
      const [r, c] = clue.position;
      const key = clue.direction === 'across' ? `${r}-${c + i}` : `${r + i}-${c}`;
      clueMap.set(key, { answer: clue.answer, direction: clue.direction });
    }
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, row: number, col: number) => {
    if (isSubmitted) return;
    const value = e.target.value.toUpperCase().slice(-1);
    const newGrid = grid.map(r => [...r]);
    newGrid[row][col] = value;
    setGrid(newGrid);

    if (value) {
      if (col < cols - 1 && inputRefs.current[row][col + 1]) {
        inputRefs.current[row][col + 1]?.focus();
      } else if (row < rows - 1 && inputRefs.current[row + 1][col]) {
        inputRefs.current[row + 1][col]?.focus();
      }
    }
  };

  const checkAnswers = useCallback(() => {
    let correctCount = 0;
    const newCorrectness = Array(rows).fill(null).map(() => Array(cols).fill(null));

    clues.forEach(clue => {
      let isWordCorrect = true;
      for (let i = 0; i < clue.answer.length; i++) {
        const [r, c] = clue.position;
        const char = clue.direction === 'across' ? grid[r][c + i] : grid[r + i][c];
        if (char !== clue.answer[i]) {
          isWordCorrect = false;
          break;
        }
      }

      if (isWordCorrect) {
        correctCount++;
        for (let i = 0; i < clue.answer.length; i++) {
          const [r, c] = clue.position;
          if (clue.direction === 'across') newCorrectness[r][c + i] = true;
          else newCorrectness[r + i][c] = true;
        }
      } else {
        for (let i = 0; i < clue.answer.length; i++) {
          const [r, c] = clue.position;
          if (clue.direction === 'across') newCorrectness[r][c + i] = false;
          else newCorrectness[r + i][c] = false;
        }
      }
    });

    setCorrectness(newCorrectness);
    setIsSubmitted(true);

    const totalQuestions = clues.length;
    const incorrectAnswers = totalQuestions - correctCount;
    const accuracy = (correctCount / totalQuestions) * 100;
    
    let feedback = 'Bạn đã làm rất tốt!';
    if (accuracy < 50) {
      feedback = 'Có vẻ bạn cần ôn lại các khái niệm chính trong bài. Hãy thử đọc lại nhé!';
    } else if (accuracy < 80) {
      feedback = 'Khá tốt! Hãy xem lại một vài định nghĩa để nắm chắc hơn kiến thức.';
    }

    onGameEnd({
      lessonId: 8,
      totalQuestions: totalQuestions,
      correctAnswers: correctCount,
      incorrectAnswers: incorrectAnswers,
      accuracy: accuracy,
      feedback,
    });
  }, [rows, cols, clues, grid, onGameEnd]);

  useEffect(() => {
    // Focus the first input on mount
    for(let r=0; r<rows; r++) {
      for(let c=0; c<cols; c++) {
        if(clueMap.has(`${r}-${c}`)) {
          inputRefs.current[r][c]?.focus();
          return;
        }
      }
    }
  }, [clueMap, rows, cols]);

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 items-start">
      <div className="w-full lg:w-1/2">
        <h2 className="text-2xl font-bold mb-4 text-purple-800">Trò chơi Ô chữ: Dinh dưỡng & Tiêu hoá</h2>
        <div className="bg-white p-4 rounded-xl shadow-lg" style={{ aspectRatio: '1 / 1' }}>
          <div className={`grid gap-1`} style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
            {Array.from({ length: rows }).map((_, r) =>
              Array.from({ length: cols }).map((_, c) => {
                const isClueCell = clueMap.has(`${r}-${c}`);
                const correctnessClass = isSubmitted
                  ? correctness[r][c] === true
                    ? 'bg-green-200 border-green-400'
                    : correctness[r][c] === false ? 'bg-red-200 border-red-400' : 'bg-gray-100'
                  : 'bg-white';
                
                const isKeywordCell = mainKeywordPosition.col === c && mainKeywordPosition.letters.includes(r);
                
                return (
                  <div key={`${r}-${c}`} className="relative w-full aspect-square">
                    {isClueCell ? (
                      <input
                        ref={el => { if(inputRefs.current[r]) inputRefs.current[r][c] = el; }}
                        type="text"
                        maxLength={1}
                        value={grid[r][c]}
                        onChange={(e) => handleChange(e, r, c)}
                        className={`w-full h-full text-center font-bold text-lg border-2 rounded-md ${correctnessClass} ${isKeywordCell ? 'ring-2 ring-yellow-400' : ''} transition-colors uppercase`}
                        disabled={isSubmitted}
                      />
                    ) : (
                      <div className="w-full h-full bg-violet-100 rounded-md"></div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
        <div className="mt-6 text-center">
            <button 
              onClick={checkAnswers}
              disabled={isSubmitted}
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-violet-700 text-white font-bold rounded-full shadow-lg hover:scale-105 transform transition-transform disabled:bg-gray-400 disabled:scale-100"
            >
              {isSubmitted ? 'Đã Nộp Bài' : 'Kiểm tra kết quả'}
            </button>
        </div>
      </div>
      <div className="w-full lg:w-1/2 bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-bold mb-4 text-purple-800">Gợi ý</h3>
        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
            <div>
                <h4 className="font-semibold text-violet-700">Hàng ngang</h4>
                <ul className="list-decimal list-inside mt-2 space-y-1 text-gray-700">
                    {clues.filter(c => c.direction === 'across').map(c => <li key={c.clue}>{c.clue}</li>)}
                </ul>
            </div>
            <div>
                <h4 className="font-semibold text-violet-700">Hàng dọc</h4>
                <ul className="list-decimal list-inside mt-2 space-y-1 text-gray-700">
                    {clues.filter(c => c.direction === 'down').map(c => <li key={c.clue}>{c.clue}</li>)}
                </ul>
            </div>
             {isSubmitted && <div className="mt-4 p-3 bg-yellow-100 border border-yellow-300 rounded-lg text-yellow-800 font-semibold text-center">
                Từ khóa hàng dọc là: SỨC KHỎE
             </div>}
        </div>
      </div>
    </div>
  );
};
