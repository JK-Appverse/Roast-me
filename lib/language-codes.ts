
const languageCodeMap: Record<string, string> = {
  English: 'en-US',
  Hindi: 'hi-IN',
  Spanish: 'es-ES',
  French: 'fr-FR',
  German: 'de-DE',
  Punjabi: 'pa-IN',
};

export function getLanguageCode(language: string): string {
  return languageCodeMap[language] || 'en-US';
}

    