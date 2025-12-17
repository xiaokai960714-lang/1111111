/**
 * health check
 */
export function healthController() {
  return { status: 'ok', timestamp: Date.now() };
}
