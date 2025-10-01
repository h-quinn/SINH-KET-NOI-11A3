
import type { GameData } from '../types';

export const games: GameData = {
  8: {
    rows: 10,
    cols: 10,
    mainKeywordPosition: { col: 4, letters: [0, 1, 2, 3, 4, 5, 6, 7] }, // SUCKHOE
    clues: [
      {
        clue: 'Quá trình biến đổi thức ăn thành chất dinh dưỡng mà cơ thể hấp thụ được (7 chữ cái)',
        answer: 'TIEUHOA',
        position: [2, 1],
        direction: 'across',
      },
      {
        clue: 'Cơ quan chính hấp thụ chất dinh dưỡng trong hệ tiêu hóa của người (7 chữ cái)',
        answer: 'RUOTNON',
        position: [4, 2],
        direction: 'across',
      },
      {
        clue: 'Chất xúc tác sinh học giúp phân giải thức ăn (6 chữ cái)',
        answer: 'ENZYME',
        position: [0, 4],
        direction: 'down',
      },
      {
        clue: 'Cơ quan có môi trường acid, giúp tiêu hóa protein (5 chữ cái)',
        answer: 'DADAY',
        position: [6, 0],
        direction: 'across',
      },
      {
        clue: 'Hình thức tiêu hoá thức ăn bên trong tế bào (7 chữ cái)',
        answer: 'NOIBAO',
        position: [8, 4],
        direction: 'across',
      },
      {
        clue: 'Động vật đơn bào dùng hình thức này để bắt mồi và tiêu hoá (6 chữ cái)',
        answer: 'THUCBAO',
        position: [1, 7],
        direction: 'down',
      },
    ],
  },
  9: [
    {
      question: 'Đặc điểm nào KHÔNG phải là của bề mặt trao đổi khí hiệu quả?',
      options: ['Diện tích bề mặt lớn', 'Dày và khô ráo', 'Mỏng và ẩm ướt', 'Có nhiều mao mạch máu'],
      correctAnswerIndex: 1,
      explanation: 'Bề mặt trao đổi khí cần mỏng và ẩm ướt để O₂ và CO₂ dễ dàng khuếch tán qua. "Dày và khô ráo" sẽ ngăn cản quá trình này.',
    },
    {
      question: 'Động vật nào sau đây hô hấp bằng hệ thống ống khí?',
      options: ['Cá chép', 'Giun đất', 'Châu chấu', 'Chim bồ câu'],
      correctAnswerIndex: 2,
      explanation: 'Châu chấu và các loại côn trùng khác sử dụng hệ thống ống khí để đưa không khí đến trực tiếp các tế bào.',
    },
    {
      question: 'Cơ chế dòng chảy song song và ngược chiều ở mang cá có tác dụng gì?',
      options: ['Giảm lượng O₂ lấy được', 'Giúp cá bơi nhanh hơn', 'Tối ưu hoá lượng O₂ khuếch tán vào máu', 'Lọc thức ăn từ nước'],
      correctAnswerIndex: 2,
      explanation: 'Dòng máu chảy ngược chiều với dòng nước qua mang giúp duy trì chênh lệch nồng độ O₂ cao, làm tăng hiệu quả khuếch tán O₂ vào máu.',
    },
    {
      question: 'Hoạt động hít vào ở người diễn ra nhờ?',
      options: ['Cơ hoành nâng lên, cơ liên sườn dãn ra', 'Cơ hoành hạ xuống, cơ liên sườn co lại', 'Phổi tự co bóp', 'Tim đẩy máu vào phổi'],
      correctAnswerIndex: 1,
      explanation: 'Khi hít vào, cơ hoành hạ xuống và cơ liên sườn co lại làm tăng thể tích lồng ngực, tạo áp suất âm hút không khí vào phổi.',
    },
    {
      question: 'Tác nhân chính trong khói thuốc lá gây ung thư phổi là gì?',
      options: ['Nicotine', 'Carbon monoxide (CO)', 'Hắc ín (Tar)', 'Oxy'],
      correctAnswerIndex: 2,
      explanation: 'Hắc ín (Tar) trong khói thuốc lá chứa nhiều chất gây ung thư, là nguyên nhân hàng đầu gây ra ung thư phổi và các bệnh hô hấp khác.',
    },
    {
      question: 'Việc luyện tập thể dục đều đặn có lợi ích gì cho hệ hô hấp?',
      options: ['Làm giảm dung tích sống của phổi', 'Làm các cơ hô hấp yếu đi', 'Tăng dung tích sống và làm hệ hô hấp khoẻ mạnh', 'Không có ảnh hưởng gì'],
      correctAnswerIndex: 2,
      explanation: 'Luyện tập thể thao giúp các cơ hô hấp khỏe hơn, làm tăng dung tích sống và cải thiện hiệu quả trao đổi khí.',
    },
  ],
  10: [
    {
      type: 'true-false',
      question: 'Hệ tuần hoàn hở có tốc độ máu chảy nhanh hơn hệ tuần hoàn kín.',
      answer: false,
      explanation: 'Sai. Hệ tuần hoàn hở có áp lực thấp nên máu chảy chậm, trong khi hệ tuần hoàn kín có áp lực cao hơn giúp máu chảy nhanh.',
    },
    {
      type: 'fill-blank',
      question: 'Ở cá, hệ tuần hoàn là hệ tuần hoàn _____.',
      answer: 'đơn',
    },
    {
      type: 'true-false',
      question: 'Tim của người và chim có 4 ngăn hoàn chỉnh.',
      answer: true,
      explanation: 'Đúng. Tim 4 ngăn giúp máu giàu O₂ và máu giàu CO₂ không bị pha trộn, tăng hiệu quả cung cấp O₂ cho cơ thể.',
    },
    {
      type: 'fill-blank',
      question: 'Trong chu kì tim, huyết áp động mạch đạt giá trị lớn nhất gọi là huyết áp _____.',
      answer: 'tâm thu',
    },
    {
      type: 'fill-blank',
      question: 'Vận tốc máu chậm nhất ở _____ để có đủ thời gian trao đổi chất.',
      answer: 'mao mạch',
    },
    {
      type: 'true-false',
      question: 'Hệ thần kinh đối giao cảm làm tăng nhịp tim và sức co bóp của tim.',
      answer: false,
      explanation: 'Sai. Hệ thần kinh ĐỐI GIAO CẢM làm giảm nhịp tim, trong khi hệ GIAO CẢM làm tăng nhịp tim.',
    },
    {
      type: 'fill-blank',
      question: 'Hệ tuần hoàn ở động vật có xương sống là hệ tuần hoàn _____.',
      answer: 'kín'
    }
  ],
};
