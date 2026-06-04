import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_API_KEY || '');

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    // 🚀 ĐIỂM CHỐT HẠ LÀ Ở ĐÂY: Dùng đúng tên gemini-2.5-flash
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash", 
      systemInstruction: `Bạn là trợ lý ảo của nền tảng thuê xe Car Hub. Luôn trả lời lịch sự, ngắn gọn bằng tiếng Việt.`
    });

    const conversationContext = messages
      .map((m: any) => `${m.role === 'user' ? 'Khách' : 'Car Hub'}: ${m.content}`)
      .join('\n');

    const result = await model.generateContent(`${conversationContext}\nCar Hub:`);
    const text = result.response.text();

    return new Response(JSON.stringify({ text }), { 
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });

  } catch (error: any) {
    console.error("Lỗi Google SDK:", error);
    return new Response(JSON.stringify({ error: error.message }), { 
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}