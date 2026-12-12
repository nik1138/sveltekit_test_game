// Preference-only storage. Quiz progress and rounds are never stored.
// Change the prefix when you start a new game from this template.
export const STORAGE_KEYS = {
  theme: 'sveltekit-test-game-theme',
  language: 'sveltekit-test-game-language',
  questionMode: 'sveltekit-test-game-question-mode',
  questionTopics: 'sveltekit-test-game-question-topics',
  gameMode: 'sveltekit-test-game-game-mode',
  timer: 'sveltekit-test-game-timer',
};

export function readStoredValue(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
