import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { SUPPORTED_LANGUAGES, type Language } from '$lib/i18n';

// 빌드 시 각 언어별 정적 페이지 생성
export const prerender = true;

// 정적 경로 생성 (빌드 시 en, ko, ja 페이지 모두 생성)
export function entries() {
	return SUPPORTED_LANGUAGES.map(lang => ({ lang }));
}

// 번역 데이터 로드
export const load: PageLoad = async ({ params }) => {
	const { lang } = params;

	// 지원하지 않는 언어는 404
	if (!SUPPORTED_LANGUAGES.includes(lang as Language)) {
		throw error(404, 'Language not found');
	}

	try {
		// 번역 파일 동적 import (빌드 시 각 언어별로 처리됨)
		const translations = await import(`../../lib/translations/${lang}.json`);

		return {
			lang,
			t: translations.default
		};
	} catch (e) {
		throw error(500, `Failed to load translations for ${lang}`);
	}
};
