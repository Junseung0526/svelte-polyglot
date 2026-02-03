<script lang="ts">
	import type { PageData } from './$types';
	import { SUPPORTED_LANGUAGES, languageNames } from '$lib/i18n';
	import '$lib/styles/restaurant.css';
	import steakImg from '$lib/assets/스테이크.png';
	import pizzaImg from '$lib/assets/피자.png';
	import burgerImg from '$lib/assets/햄버거.png';
	import carbonaraImg from '$lib/assets/까르보나라.png';

	let { data }: { data: PageData } = $props();
	const { lang, t } = data;

	let currentSection = $state('home');

	// 페이지 로드 시 URL 해시에서 섹션 복원
	$effect(() => {
		if (typeof window !== 'undefined') {
			const hash = window.location.hash.slice(1); // # 제거
			if (hash && ['home', 'menu', 'about', 'contact'].includes(hash)) {
				currentSection = hash;
			}
		}
	});

	// 섹션 변경 시 URL 해시 업데이트
	function changeSection(section: string) {
		currentSection = section;
		if (typeof window !== 'undefined') {
			window.location.hash = section;
		}
	}

	// 메뉴 아이템 (번역 적용) - $derived로 반응형으로 만듦
	const menuItems = $derived({
		appetizers: [
			{ key: 'caesar_salad', ...t.menu.items.caesar_salad, image: null },
			{ key: 'bruschetta', ...t.menu.items.bruschetta, image: null },
			{ key: 'soup_day', ...t.menu.items.soup_day, image: null }
		],
		mains: [
			{ key: 'grilled_salmon', ...t.menu.items.grilled_salmon, image: burgerImg },
			{ key: 'beef_steak', ...t.menu.items.beef_steak, image: steakImg },
			{ key: 'pasta_carbonara', ...t.menu.items.pasta_carbonara, image: carbonaraImg },
			{ key: 'vegetarian_pizza', ...t.menu.items.vegetarian_pizza, image: pizzaImg }
		],
		desserts: [
			{ key: 'chocolate_cake', ...t.menu.items.chocolate_cake, image: null },
			{ key: 'tiramisu', ...t.menu.items.tiramisu, image: null },
			{ key: 'fruit_tart', ...t.menu.items.fruit_tart, image: null }
		]
	});
</script>

<svelte:head>
	<title>{t.header.logo}</title>
</svelte:head>

<div class="container">
	<!-- Header -->
	<header>
		<div class="logo">{t.header.logo}</div>
		<nav>
			<button onclick={() => changeSection('home')} class:active={currentSection === 'home'}>
				{t.header.nav.home}
			</button>
			<button onclick={() => changeSection('menu')} class:active={currentSection === 'menu'}>
				{t.header.nav.menu}
			</button>
			<button onclick={() => changeSection('about')} class:active={currentSection === 'about'}>
				{t.header.nav.about}
			</button>
			<button onclick={() => changeSection('contact')} class:active={currentSection === 'contact'}>
				{t.header.nav.contact}
			</button>
		</nav>
		<!-- 언어 전환 -->
		<div class="language-switcher">
			{#each SUPPORTED_LANGUAGES as langCode}
				<a
					href="/{langCode}/#{currentSection}"
					class:active={langCode === lang}
					class="lang-btn"
					data-sveltekit-reload
				>
					{languageNames[langCode]}
				</a>
			{/each}
		</div>
	</header>

	<!-- Hero Section -->
	{#if currentSection === 'home'}
	<section class="hero">
		<h1>{t.hero.title}</h1>
		<p class="subtitle">{t.hero.subtitle}</p>
		<p class="description">{t.hero.description}</p>
		<button class="cta-button" onclick={() => changeSection('menu')}>
			{t.hero.cta}
		</button>
	</section>
	{/if}

	<!-- Menu Section -->
	{#if currentSection === 'menu'}
	<section class="menu">
		<h2>{t.menu.title}</h2>
		<p class="section-subtitle">{t.menu.subtitle}</p>

		<div class="menu-category">
			<h3>{t.menu.categories.appetizers}</h3>
			<div class="menu-items">
				{#each menuItems.appetizers as item}
				<div class="menu-item">
					<div class="item-header">
						<h4>{item.name}</h4>
						<span class="price">{item.price}</span>
					</div>
					<p class="item-description">{item.description}</p>
				</div>
				{/each}
			</div>
		</div>

		<div class="menu-category">
			<h3>{t.menu.categories.mains}</h3>
			<div class="menu-items-grid">
				{#each menuItems.mains as item}
				<div class="menu-item-card">
					{#if item.image}
						<div class="item-image">
							<img src={item.image} alt={item.name} />
						</div>
					{/if}
					<div class="item-content">
						<div class="item-header">
							<h4>{item.name}</h4>
							<span class="price">{item.price}</span>
						</div>
						<p class="item-description">{item.description}</p>
					</div>
				</div>
				{/each}
			</div>
		</div>

		<div class="menu-category">
			<h3>{t.menu.categories.desserts}</h3>
			<div class="menu-items">
				{#each menuItems.desserts as item}
				<div class="menu-item">
					<div class="item-header">
						<h4>{item.name}</h4>
						<span class="price">{item.price}</span>
					</div>
					<p class="item-description">{item.description}</p>
				</div>
				{/each}
			</div>
		</div>
	</section>
	{/if}

	<!-- About Section -->
	{#if currentSection === 'about'}
	<section class="about">
		<h2>{t.about.title}</h2>
		<div class="about-content">
			<div class="about-text">
				<h3>{t.about.story.title}</h3>
				<p>{t.about.story.paragraph1}</p>
				<p>{t.about.story.paragraph2}</p>
			</div>
			<div class="about-info">
				<h3>{t.about.hours.title}</h3>
				<ul>
					<li><strong>{t.about.hours.weekdays}</strong> {t.about.hours.weekdays_time}</li>
					<li><strong>{t.about.hours.saturday}</strong> {t.about.hours.saturday_time}</li>
					<li><strong>{t.about.hours.sunday}</strong> {t.about.hours.sunday_time}</li>
				</ul>
				<h3>{t.about.features.title}</h3>
				<ul>
					<li>{t.about.features.wifi}</li>
					<li>{t.about.features.outdoor}</li>
					<li>{t.about.features.private}</li>
					<li>{t.about.features.takeaway}</li>
				</ul>
			</div>
		</div>
	</section>
	{/if}

	<!-- Contact Section -->
	{#if currentSection === 'contact'}
	<section class="contact">
		<h2>{t.contact.title}</h2>
		<p class="section-subtitle">{t.contact.subtitle}</p>

		<div class="contact-info">
			<div class="info-card">
				<h3>{t.contact.address.title}</h3>
				<p>{t.contact.address.street}</p>
				<p>{t.contact.address.district}</p>
				<p>{t.contact.address.city}</p>
			</div>
			<div class="info-card">
				<h3>{t.contact.phone.title}</h3>
				<p>{t.contact.phone.number}</p>
				<p>{t.contact.phone.note}</p>
			</div>
			<div class="info-card">
				<h3>{t.contact.email.title}</h3>
				<p>{t.contact.email.info}</p>
				<p>{t.contact.email.reservations}</p>
			</div>
		</div>

		<div class="reservation-form">
			<h3>{t.contact.reservation.title}</h3>
			<form>
				<input type="text" placeholder={t.contact.reservation.form.name} required />
				<input type="email" placeholder={t.contact.reservation.form.email} required />
				<input type="tel" placeholder={t.contact.reservation.form.phone} required />
				<input type="date" placeholder={t.contact.reservation.form.date} required />
				<input type="time" placeholder={t.contact.reservation.form.time} required />
				<input type="number" placeholder={t.contact.reservation.form.guests} min="1" max="20" required />
				<textarea placeholder={t.contact.reservation.form.requests} rows="4"></textarea>
				<button type="submit">{t.contact.reservation.form.submit}</button>
			</form>
		</div>
	</section>
	{/if}

	<!-- Footer -->
	<footer>
		<div class="footer-content">
			<div class="footer-section">
				<h4>{t.header.logo}</h4>
				<p>{t.footer.tagline}</p>
			</div>
			<div class="footer-section">
				<h4>{t.footer.quick_links}</h4>
				<ul>
					<li><button onclick={() => changeSection('menu')}>{t.header.nav.menu}</button></li>
					<li><button onclick={() => changeSection('about')}>{t.header.nav.about}</button></li>
					<li><button onclick={() => changeSection('contact')}>{t.header.nav.contact}</button></li>
				</ul>
			</div>
			<div class="footer-section">
				<h4>{t.footer.follow}</h4>
				<p>{t.footer.social}</p>
			</div>
		</div>
		<div class="copyright">
			<p>{t.footer.copyright}</p>
		</div>
	</footer>
</div>
