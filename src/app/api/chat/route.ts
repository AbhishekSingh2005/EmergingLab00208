import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(request: NextRequest) {
  try {
    const { documentText, question, conversationHistory } = await request.json();

    if (!documentText || !question) {
      return NextResponse.json(
        { error: "Document text and question are required" },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "Gemini API key not configured" },
        { status: 500 }
      );
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Build conversation context
    let conversationContext = "";
    if (conversationHistory && conversationHistory.length > 0) {
      conversationContext = "\n\nPrevious conversation:\n";
      conversationHistory.forEach((msg: { role: string; content: string }) => {
        conversationContext += `${msg.role === "user" ? "User" : "Assistant"}: ${msg.content}\n`;
      });
    }

    const prompt = `You are a legal document analysis AI assistant. You have access to the following legal document and should answer questions about it accurately and helpfully.

Document:
${documentText}
${conversationContext}

User Question: ${question}

Please provide a clear, accurate, and helpful answer based on the document. If the information is not in the document, say so. If legal advice is requested, remind the user that you provide information only and they should consult with a qualified attorney for legal advice.

Keep your response concise and focused on answering the specific question.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const answer = response.text();

    return NextResponse.json({
      success: true,
      answer: answer.trim(),
    });
  } catch (error) {
    console.error("Error processing chat:", error);
    return NextResponse.json(
      { error: "Failed to process question" },
      { status: 500 }
    );
  }
}