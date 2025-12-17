/**
 * 處理聯絡表單
 * @param {{name:string,email:string,message:string}} payload
 * @throws {import('../middleware/errors').BadRequestError} 若欄位不完整或格式不正確
 */
import { BadRequestError } from '../middleware/errors.js';

export async function contactController(payload) {
  const { name, email, message } = payload || {};
  if (!name || !email || !message) {
    throw new BadRequestError("Missing required fields (name, email, message)");
  }
  if (typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string') {
    throw new BadRequestError('Invalid field types');
  }
  // 簡單 email 格式檢查
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    throw new BadRequestError('Invalid email format');
  }

  // TODO: 可加入郵件傳送或第三方整合，目前僅回傳成功
  return { status: 'ok', received: { name, email } };
}
