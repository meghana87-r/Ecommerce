(function () {
	const products = [
		{
			id: 'p1',
			name: 'Handcrafted Ceramic Mug',
			description: 'A cozy 12oz mug with matte glaze. Dishwasher safe and gift-ready.',
			category: 'Home & Living',
			price: 22.0,
			images: [
				'https://images.unsplash.com/photo-1524594227085-856db0638b7b?q=80&w=1200&auto=format&fit=crop',
				'https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=1200&auto=format&fit=crop'
			],
			tag: 'Bestseller'
		},
		{
			id: 'p2',
			name: 'Minimalist Backpack',
			description: 'Lightweight, water-resistant backpack with 15" laptop sleeve.',
			category: 'Accessories',
			price: 59.99,
			images: [
				'https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1200&auto=format&fit=crop',
				'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?q=80&w=1200&auto=format&fit=crop'
			],
			tag: 'New'
		},
		{
			id: 'p3',
			name: 'Aromatherapy Candle',
			description: 'Soy wax candle with lavender and cedarwood notes. 40-hour burn.',
			category: 'Home & Living',
			price: 28.5,
			images: [
				'https://images.unsplash.com/photo-1519682337058-a94d519337bc?q=80&w=1200&auto=format&fit=crop',
				'https://images.unsplash.com/photo-1507254521128-9d4d0f669c8a?q=80&w=1200&auto=format&fit=crop'
			],
			tag: 'Eco'
		},
		{
			id: 'p4',
			name: 'Leather Wallet',
			description: 'Premium full-grain leather wallet with RFID protection.',
			category: 'Accessories',
			price: 45.0,
			images: [
				'https://images.unsplash.com/photo-1523297730650-4a77a78e8bdf?q=80&w=1200&auto=format&fit=crop',
				'https://images.unsplash.com/photo-1610276198568-eb6d0ff53e48?q=80&w=1200&auto=format&fit=crop'
			],
			tag: 'Handmade'
		},
		{
			id: 'p5',
			name: 'Organic Cotton T-Shirt',
			description: 'Super-soft tee with breathable fabric and relaxed fit.',
			category: 'Apparel',
			price: 29.0,
			images: [
				'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop',
				'https://images.unsplash.com/photo-1503342217505-b0a15cf70489?q=80&w=1200&auto=format&fit=crop'
			],
			tag: 'Popular'
		},
		{
			id: 'p6',
			name: 'Desk Plant Set',
			description: 'Pair of low-maintenance succulents in ceramic planters.',
			category: 'Home & Living',
			price: 19.99,
			images: [
				'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1200&auto=format&fit=crop',
				'https://images.unsplash.com/photo-1463320726281-696a485928c7?q=80&w=1200&auto=format&fit=crop'
			],
			tag: 'Gift'
		}
	];

	// DOM refs
	const galleryEl = document.getElementById('gallery');
	const searchInput = document.getElementById('searchInput');
	const categorySelect = document.getElementById('categorySelect');
	const priceSelect = document.getElementById('priceSelect');
	const sortSelect = document.getElementById('sortSelect');

	const modal = document.getElementById('productModal');
	const modalSlides = document.getElementById('modalSlides');
	const modalTitle = document.getElementById('modalTitle');
	const modalPrice = document.getElementById('modalPrice');
	const modalDesc = document.getElementById('modalDesc');
	const ctaBtn = document.getElementById('ctaBtn');

	let swiperInstance = null;

	function currency(amount) {
		return `$${amount.toFixed(2)}`;
	}

	function getCategories() {
		const set = new Set(products.map(p => p.category));
		return Array.from(set).sort();
	}

	function populateCategoryFilter() {
		const cats = getCategories();
		cats.forEach(c => {
			const opt = document.createElement('option');
			opt.value = c; opt.textContent = c; categorySelect.appendChild(opt);
		});
	}

	function renderCards(list) {
		galleryEl.innerHTML = '';
		if (!list.length) {
			galleryEl.innerHTML = '<p style="color: var(--muted);">No products match your filters.</p>';
			return;
		}
		for (const p of list) {
			const card = document.createElement('article');
			card.className = 'card';
			card.innerHTML = `
				<div class="card-media">
					<img src="${p.images[0]}" alt="${p.name}" loading="lazy"/>
					${p.tag ? `<span class="badge">${p.tag}</span>` : ''}
				</div>
				<div class="card-body">
					<h3 class="card-title">${p.name}</h3>
					<p class="card-price">${currency(p.price)}</p>
					<div class="card-footer">
						<button class="btn" data-view="${p.id}">Quick view</button>
						<button class="btn primary" data-buy="${p.id}">Buy</button>
					</div>
				</div>
			`;
			galleryEl.appendChild(card);
		}
	}

	function applyFilters() {
		const term = (searchInput.value || '').trim().toLowerCase();
		const cat = categorySelect.value;
		const price = priceSelect.value;
		const sort = sortSelect.value;

		let list = products.filter(p => {
			const matchesTerm = !term || (
				p.name.toLowerCase().includes(term) ||
				p.description.toLowerCase().includes(term)
			);
			const matchesCat = cat === 'all' || p.category === cat;
			let matchesPrice = true;
			if (price !== 'all') {
				const [min, max] = price.split('-').map(Number);
				matchesPrice = p.price >= min && p.price <= max;
			}
			return matchesTerm && matchesCat && matchesPrice;
		});

		// sort
		list = list.slice();
		if (sort === 'price-asc') list.sort((a,b) => a.price - b.price);
		if (sort === 'price-desc') list.sort((a,b) => b.price - a.price);
		if (sort === 'name-asc') list.sort((a,b) => a.name.localeCompare(b.name));
		if (sort === 'name-desc') list.sort((a,b) => b.name.localeCompare(a.name));

		renderCards(list);
	}

	function openModal(product) {
		modal.setAttribute('aria-hidden', 'false');
		modalTitle.textContent = product.name;
		modalPrice.textContent = currency(product.price);
		modalDesc.textContent = product.description;
		ctaBtn.onclick = () => {
			window.location.href = `mailto:hello@example.com?subject=Inquiry: ${encodeURIComponent(product.name)}`;
		};

		// slides
		modalSlides.innerHTML = '';
		for (const src of product.images) {
			const slide = document.createElement('div');
			slide.className = 'swiper-slide';
			slide.innerHTML = `<img src="${src}" alt="${product.name}"/>`;
			modalSlides.appendChild(slide);
		}

		// init or update Swiper if available
		if (window.Swiper) {
			if (swiperInstance) {
				swiperInstance.update();
				swiperInstance.slideTo(0, 0);
			} else {
				swiperInstance = new Swiper('#modalSwiper', {
					loop: false,
					spaceBetween: 8,
					pagination: { el: '.swiper-pagination', clickable: true },
					navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
				});
			}
		}
	}

	function closeModal() {
		modal.setAttribute('aria-hidden', 'true');
	}

	// Delegated events
	galleryEl.addEventListener('click', (e) => {
		const t = e.target;
		if (t.matches('[data-view]')) {
			const id = t.getAttribute('data-view');
			const product = products.find(p => p.id === id);
			if (product) openModal(product);
		}
		if (t.matches('[data-buy]')) {
			const id = t.getAttribute('data-buy');
			const product = products.find(p => p.id === id);
			if (product) {
				window.location.href = `mailto:hello@example.com?subject=Purchase: ${encodeURIComponent(product.name)}`;
			}
		}
	});

	modal.addEventListener('click', (e) => {
		const t = e.target;
		if (t.hasAttribute('data-close') || t.classList.contains('modal-backdrop')) closeModal();
	});
	window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

	// Filters
	[searchInput, categorySelect, priceSelect, sortSelect].forEach(el => {
		el.addEventListener('input', applyFilters);
		el.addEventListener('change', applyFilters);
	});

	// Init
	populateCategoryFilter();
	applyFilters();
})();

