/**
 * 簡單的錯誤轉換函式（給 serverless handler 使用）
 * @param {Error} err
 * @returns {{statusCode:number, body:object}}
 */
export function toHttpError(err) {
  const statusCode = err?.statusCode || 500;
  const body = { error: err.message || 'Internal Server Error' };
  return { statusCode, body };
}
