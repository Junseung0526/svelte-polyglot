// 지원하는 언어 목록
export const SUPPORTED_LANGUAGES = ['en', 'ko', 'ja'] as const;
export type Language = typeof SUPPORTED_LANGUAGES[number];

// 언어 표시 이름
export const languageNames: Record<string, string> = {
	en: 'English',
	ko: '한국어',
	ja: '日本語'
};
