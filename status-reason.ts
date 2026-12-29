/** Localized string used in `status.Update({ message })`. */
export type StatusReason = { en: string; ru: string; uk: string };

/**
 * Localized status-bar reasons for the YouTube addon (hover of the status icon).
 * Must never contain tokens, secrets or stack traces.
 */
export const STATUS_REASONS = {
  /** No saved authorization. */
  notAuthorized: {
    en: 'Not authorized. Log in in the addon settings',
    ru: 'Не авторизован. Войдите в настройках аддона',
    uk: 'Не авторизовано. Увійдіть у налаштуваннях аддона',
  },
  /** Token expired or revoked, or required permissions are missing. */
  authExpired: {
    en: 'YouTube authorization expired. Log in again in the addon settings',
    ru: 'Авторизация YouTube слетела. Войдите заново в настройках аддона',
    uk: 'Авторизація YouTube злетіла. Увійдіть знову в налаштуваннях аддона',
  },
  /** Tracking could not be started. */
  startFailed: {
    en: 'Could not connect to YouTube. Check your network and try again',
    ru: 'Не удалось подключиться к YouTube. Проверьте сеть и повторите',
    uk: 'Не вдалося підключитися до YouTube. Перевірте мережу та повторіть',
  },
  /** Daily API quota is used up. */
  quotaExceeded: {
    en: 'YouTube API quota exceeded. Try again later',
    ru: 'Квота YouTube API исчерпана. Повторите позже',
    uk: 'Квоту YouTube API вичерпано. Повторіть пізніше',
  },
} satisfies Record<string, StatusReason>;
