import { redirect } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const prerender = true;

export const load: PageLoad = () => {
	// 기본 언어(영어)로 리디렉션
	throw redirect(307, '/en/');
};
