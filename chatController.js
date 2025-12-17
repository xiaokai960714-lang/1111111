import { callOpenAI } from "../utils/openaiClient.js";
import { BadRequestError } from "../middleware/errors.js";

/**
 * 處理聊天訊息
 * @param {{messages: Array<{role:string,content:string}>}} payload
 * @returns {Promise<{reply: string}>}
 * @throws {BadRequestError} 當 payload 格式不正確時回傳 400
 */
export async function chatController(payload) {
  const { messages } = payload || {};
  if (!messages || !Array.isArray(messages)) {
    throw new BadRequestError("Invalid payload: messages required");
  }
  // messages 應為非空陣列且每個項目有 content 字串
  if (messages.length === 0 || messages.some(m => !m || typeof m.content !== 'string')) {
    throw new BadRequestError("Invalid messages format");
  }
  // 限制最大訊息數量避免濫用
  if (messages.length > 50) {
    throw new BadRequestError("Too many messages (max 50)");
  }

  // 若環境有 OPENAI_API_KEY，呼叫 OpenAI；否則回傳預設回覆
  if (process.env.OPENAI_API_KEY) {
    const resp = await callOpenAI(messages);
    return { reply: resp };
  }

  // 簡單的 rule-based 回覆（當沒有 API key 時）
  const last = messages[messages.length - 1]?.content || "";
  if (/價格|費用|報價/.test(last)) return { reply: "您好，我們的方案會依需求訂製，請先留下聯絡方式，我們會主動聯繫您。" };
  if (/服務|提供|方案/.test(last)) return { reply: "我們提供專業的顧問與開發服務，歡迎使用聯絡表單與我們討論需求！" };
  return { reply: "您好！我是客服機器人，有什麼我可以幫忙的嗎？" };
}
