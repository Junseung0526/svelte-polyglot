<script lang="ts">
	let currentSection = 'home';

	const menuItems = {
		appetizers: [
			{ name: 'Caesar Salad', description: 'Fresh romaine lettuce with parmesan cheese and croutons', price: '$8.99' },
			{ name: 'Bruschetta', description: 'Toasted bread topped with tomatoes, garlic, and basil', price: '$7.99' },
			{ name: 'Soup of the Day', description: 'Ask your server for today\'s fresh homemade soup', price: '$6.99' }
		],
		mains: [
			{ name: 'Grilled Salmon', description: 'Fresh Atlantic salmon with lemon butter sauce and vegetables', price: '$24.99' },
			{ name: 'Beef Steak', description: 'Premium cut grilled to perfection with mashed potatoes', price: '$28.99' },
			{ name: 'Pasta Carbonara', description: 'Creamy pasta with bacon, eggs, and parmesan cheese', price: '$16.99' },
			{ name: 'Vegetarian Pizza', description: 'Wood-fired pizza with fresh vegetables and mozzarella', price: '$14.99' }
		],
		desserts: [
			{ name: 'Chocolate Cake', description: 'Rich chocolate cake with vanilla ice cream', price: '$7.99' },
			{ name: 'Tiramisu', description: 'Classic Italian dessert with coffee and mascarpone', price: '$8.99' },
			{ name: 'Fruit Tart', description: 'Fresh seasonal fruits on sweet pastry cream', price: '$6.99' }
		]
	};
</script>

<div class="container">
	<!-- Header -->
	<header>
		<div class="logo">Delicious Bites</div>
		<nav>
			<button on:click={() => currentSection = 'home'} class:active={currentSection === 'home'}>Home</button>
			<button on:click={() => currentSection = 'menu'} class:active={currentSection === 'menu'}>Menu</button>
			<button on:click={() => currentSection = 'about'} class:active={currentSection === 'about'}>About</button>
			<button on:click={() => currentSection = 'contact'} class:active={currentSection === 'contact'}>Contact</button>
		</nav>
	</header>

	<!-- Hero Section -->
	{#if currentSection === 'home'}
	<section class="hero">
		<h1>Welcome to Delicious Bites</h1>
		<p class="subtitle">Experience culinary excellence in the heart of the city</p>
		<p class="description">
			We serve the finest dishes made from fresh, locally-sourced ingredients.
			Our passionate chefs create memorable dining experiences for every guest.
		</p>
		<button class="cta-button" on:click={() => currentSection = 'menu'}>View Our Menu</button>
	</section>
	{/if}

	<!-- Menu Section -->
	{#if currentSection === 'menu'}
	<section class="menu">
		<h2>Our Menu</h2>
		<p class="section-subtitle">Carefully crafted dishes to delight your taste buds</p>

		<div class="menu-category">
			<h3>Appetizers</h3>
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
			<h3>Main Courses</h3>
			<div class="menu-items">
				{#each menuItems.mains as item}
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
			<h3>Desserts</h3>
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
		<h2>About Us</h2>
		<div class="about-content">
			<div class="about-text">
				<h3>Our Story</h3>
				<p>
					Founded in 2020, Delicious Bites has been serving the community with
					passion and dedication. Our mission is to provide exceptional dining
					experiences through innovative cuisine and warm hospitality.
				</p>
				<p>
					Every dish is prepared with care using the freshest ingredients from
					local farmers and suppliers. We believe in sustainability and supporting
					our local community.
				</p>
			</div>
			<div class="about-info">
				<h3>Opening Hours</h3>
				<ul>
					<li><strong>Monday - Friday:</strong> 11:00 AM - 10:00 PM</li>
					<li><strong>Saturday:</strong> 10:00 AM - 11:00 PM</li>
					<li><strong>Sunday:</strong> 10:00 AM - 9:00 PM</li>
				</ul>
				<h3>Features</h3>
				<ul>
					<li>Free WiFi</li>
					<li>Outdoor Seating</li>
					<li>Private Dining Room</li>
					<li>Takeaway Available</li>
				</ul>
			</div>
		</div>
	</section>
	{/if}

	<!-- Contact Section -->
	{#if currentSection === 'contact'}
	<section class="contact">
		<h2>Contact Us</h2>
		<p class="section-subtitle">We'd love to hear from you</p>

		<div class="contact-info">
			<div class="info-card">
				<h3>Address</h3>
				<p>123 Main Street</p>
				<p>Downtown District</p>
				<p>New York, NY 10001</p>
			</div>
			<div class="info-card">
				<h3>Phone</h3>
				<p>(555) 123-4567</p>
				<p>Call us for reservations</p>
			</div>
			<div class="info-card">
				<h3>Email</h3>
				<p>info@deliciousbites.com</p>
				<p>reservations@deliciousbites.com</p>
			</div>
		</div>

		<div class="reservation-form">
			<h3>Make a Reservation</h3>
			<form>
				<input type="text" placeholder="Your Name" required />
				<input type="email" placeholder="Your Email" required />
				<input type="tel" placeholder="Phone Number" required />
				<input type="date" placeholder="Date" required />
				<input type="time" placeholder="Time" required />
				<input type="number" placeholder="Number of Guests" min="1" max="20" required />
				<textarea placeholder="Special Requests" rows="4"></textarea>
				<button type="submit">Submit Reservation</button>
			</form>
		</div>
	</section>
	{/if}

	<!-- Footer -->
	<footer>
		<div class="footer-content">
			<div class="footer-section">
				<h4>Delicious Bites</h4>
				<p>Serving quality food with passion since 2020</p>
			</div>
			<div class="footer-section">
				<h4>Quick Links</h4>
				<ul>
					<li><button on:click={() => currentSection = 'menu'}>Menu</button></li>
					<li><button on:click={() => currentSection = 'about'}>About</button></li>
					<li><button on:click={() => currentSection = 'contact'}>Contact</button></li>
				</ul>
			</div>
			<div class="footer-section">
				<h4>Follow Us</h4>
				<p>Facebook | Instagram | Twitter</p>
			</div>
		</div>
		<div class="copyright">
			<p>&copy; 2024 Delicious Bites. All rights reserved.</p>
		</div>
	</footer>
</div>

<style>
	:global(body) {
		margin: 0;
		padding: 0;
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
	}

	.container {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}

	/* Header */
	header {
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		color: white;
		padding: 1.5rem 2rem;
		display: flex;
		justify-content: space-between;
		align-items: center;
		box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
	}

	.logo {
		font-size: 1.8rem;
		font-weight: bold;
	}

	nav {
		display: flex;
		gap: 1rem;
	}

	nav button {
		background: transparent;
		border: none;
		color: white;
		padding: 0.5rem 1rem;
		cursor: pointer;
		font-size: 1rem;
		border-radius: 5px;
		transition: background 0.3s;
	}

	nav button:hover,
	nav button.active {
		background: rgba(255, 255, 255, 0.2);
	}

	/* Hero Section */
	.hero {
		flex: 1;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		color: white;
		padding: 4rem 2rem;
		text-align: center;
	}

	.hero h1 {
		font-size: 3rem;
		margin-bottom: 1rem;
		text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
	}

	.subtitle {
		font-size: 1.5rem;
		margin-bottom: 1.5rem;
		opacity: 0.95;
	}

	.description {
		font-size: 1.1rem;
		max-width: 600px;
		margin: 0 auto 2rem;
		line-height: 1.6;
		opacity: 0.9;
	}

	.cta-button {
		background: white;
		color: #667eea;
		border: none;
		padding: 1rem 2rem;
		font-size: 1.1rem;
		border-radius: 50px;
		cursor: pointer;
		font-weight: bold;
		transition: transform 0.3s, box-shadow 0.3s;
	}

	.cta-button:hover {
		transform: translateY(-2px);
		box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
	}

	/* Menu Section */
	.menu {
		flex: 1;
		padding: 3rem 2rem;
		background: #f8f9fa;
	}

	.menu h2 {
		text-align: center;
		font-size: 2.5rem;
		color: #333;
		margin-bottom: 0.5rem;
	}

	.section-subtitle {
		text-align: center;
		color: #666;
		font-size: 1.2rem;
		margin-bottom: 3rem;
	}

	.menu-category {
		max-width: 900px;
		margin: 0 auto 3rem;
	}

	.menu-category h3 {
		font-size: 2rem;
		color: #667eea;
		margin-bottom: 1.5rem;
		border-bottom: 3px solid #667eea;
		padding-bottom: 0.5rem;
	}

	.menu-items {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.menu-item {
		background: white;
		padding: 1.5rem;
		border-radius: 10px;
		box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
		transition: transform 0.3s, box-shadow 0.3s;
	}

	.menu-item:hover {
		transform: translateY(-3px);
		box-shadow: 0 5px 15px rgba(0, 0, 0, 0.15);
	}

	.item-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 0.5rem;
	}

	.item-header h4 {
		margin: 0;
		font-size: 1.3rem;
		color: #333;
	}

	.price {
		font-size: 1.2rem;
		color: #667eea;
		font-weight: bold;
	}

	.item-description {
		margin: 0;
		color: #666;
		line-height: 1.5;
	}

	/* About Section */
	.about {
		flex: 1;
		padding: 3rem 2rem;
		background: white;
	}

	.about h2 {
		text-align: center;
		font-size: 2.5rem;
		color: #333;
		margin-bottom: 2rem;
	}

	.about-content {
		max-width: 1000px;
		margin: 0 auto;
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 3rem;
	}

	.about-text h3,
	.about-info h3 {
		color: #667eea;
		font-size: 1.5rem;
		margin-bottom: 1rem;
	}

	.about-text p {
		color: #666;
		line-height: 1.8;
		margin-bottom: 1rem;
	}

	.about-info ul {
		list-style: none;
		padding: 0;
	}

	.about-info li {
		padding: 0.5rem 0;
		color: #666;
		border-bottom: 1px solid #eee;
	}

	/* Contact Section */
	.contact {
		flex: 1;
		padding: 3rem 2rem;
		background: #f8f9fa;
	}

	.contact h2 {
		text-align: center;
		font-size: 2.5rem;
		color: #333;
		margin-bottom: 0.5rem;
	}

	.contact-info {
		max-width: 1000px;
		margin: 0 auto 3rem;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 2rem;
	}

	.info-card {
		background: white;
		padding: 2rem;
		border-radius: 10px;
		text-align: center;
		box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
	}

	.info-card h3 {
		color: #667eea;
		margin-bottom: 1rem;
	}

	.info-card p {
		color: #666;
		margin: 0.5rem 0;
	}

	.reservation-form {
		max-width: 600px;
		margin: 0 auto;
		background: white;
		padding: 2rem;
		border-radius: 10px;
		box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
	}

	.reservation-form h3 {
		color: #667eea;
		margin-bottom: 1.5rem;
		text-align: center;
	}

	.reservation-form form {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.reservation-form input,
	.reservation-form textarea {
		padding: 0.8rem;
		border: 1px solid #ddd;
		border-radius: 5px;
		font-size: 1rem;
		font-family: inherit;
	}

	.reservation-form input:focus,
	.reservation-form textarea:focus {
		outline: none;
		border-color: #667eea;
	}

	.reservation-form button {
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		color: white;
		border: none;
		padding: 1rem;
		border-radius: 5px;
		font-size: 1.1rem;
		cursor: pointer;
		font-weight: bold;
		transition: transform 0.3s;
	}

	.reservation-form button:hover {
		transform: translateY(-2px);
	}

	/* Footer */
	footer {
		background: #2d3436;
		color: white;
		padding: 2rem;
	}

	.footer-content {
		max-width: 1000px;
		margin: 0 auto;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 2rem;
		margin-bottom: 2rem;
	}

	.footer-section h4 {
		color: #667eea;
		margin-bottom: 1rem;
	}

	.footer-section p {
		color: #b2bec3;
		line-height: 1.6;
	}

	.footer-section ul {
		list-style: none;
		padding: 0;
	}

	.footer-section button {
		background: none;
		border: none;
		color: #b2bec3;
		cursor: pointer;
		padding: 0.3rem 0;
		text-align: left;
		transition: color 0.3s;
	}

	.footer-section button:hover {
		color: #667eea;
	}

	.copyright {
		text-align: center;
		padding-top: 2rem;
		border-top: 1px solid #636e72;
		color: #b2bec3;
	}

	.copyright p {
		margin: 0;
	}

	/* Responsive */
	@media (max-width: 768px) {
		.about-content,
		.contact-info,
		.footer-content {
			grid-template-columns: 1fr;
		}

		nav {
			flex-wrap: wrap;
		}

		.hero h1 {
			font-size: 2rem;
		}
	}
</style>
