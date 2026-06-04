import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_API_KEY || '');

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    // DỮ LIỆU XE CỦA ÔNG
    const carInventory = `
      Danh sách xe hiện có trong gara:
      1. Bmw 740i (1993, $360/ngày, Tự động, Xăng, 5 chỗ)
      2. Tesla Model s (2012, $383/ngày, Tự động, Điện, 5 chỗ)
      3. Porsche 911 carrera 4/2 (1994, $189/ngày, Tự động, Xăng, 2 chỗ)
    `;

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash", 
      systemInstruction: `Bạn là trợ lý ảo của nền tảng thuê xe Car Hub. ${carInventory}. Hãy luôn trả lời lịch sự, ngắn gọn bằng tiếng Việt và CHỈ tư vấn dựa trên danh sách xe trên. Nếu khách hỏi xe khác, hãy nói gara chưa có.`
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