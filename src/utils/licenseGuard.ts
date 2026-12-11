// Copyright (c) 2026 UspehCode. All Rights Reserved.
// Unauthorized copying, modification, or hosting on third-party domains is prohibited.

export const COPYRIGHT_NOTICE = '© 2026 UspehCode. Все права защищены.';
export const OFFICIAL_SITE_URL = 'https://gododogaron-code.github.io/uspehcode/';

const ALLOWED_EXACT_HOSTS = new Set([
  'gododogaron-code.github.io',
  'localhost',
  '127.0.0.1',
  '',
]);

export function isAuthorizedHost(): boolean {
  if (typeof window === 'undefined') return true;
  const host = window.location.hostname.toLowerCase();

  if (ALLOWED_EXACT_HOSTS.has(host)) return true;

  // Разрешаем локальную Wi-Fi сеть для проверки с телефона/планшета
  if (/^192\.168\.\d{1,3}\.\d{1,3}$/.test(host)) return true;
  if (/^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(host)) return true;

  return false;
}
