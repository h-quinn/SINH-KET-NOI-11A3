
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY is not set in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const searchWithGemini = async (query: string, context: string): Promise<string> => {
  if (!API_KEY) {
    return "Lỗi: API Key chưa được cấu hình. Vui lòng kiểm tra lại.";
  }
  
  try {
    const prompt = `Bạn là một trợ lý học tập môn Sinh học lớp 11, trả lời câu hỏi của học sinh. Dựa CHÍNH XÁC và DUY NHẤT vào nội dung sách giáo khoa được cung cấp dưới đây, hãy trả lời câu hỏi một cách ngắn gọn, súc tích và dễ hiểu. Không sử dụng bất kỳ kiến thức nào bên ngoài. Nếu câu hỏi không liên quan đến nội dung được cung cấp, hãy trả lời: "Câu hỏi của bạn nằm ngoài phạm vi kiến thức của các bài học này. Vui lòng đặt câu hỏi liên quan đến Bài 8, 9, 10."

NỘI DUNG SÁCH GIÁO KHOA:
---
${context}
---

CÂU HỎI CỦA HỌC SINH: "${query}"

TRẢ LỜI:`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Đã có lỗi xảy ra khi kết nối với AI. Vui lòng thử lại sau.";
  }
};
