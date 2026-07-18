/* script.js - helper behavior for the latest IMARA HTML layout */

document.addEventListener('DOMContentLoaded', () => {
	const showPageIfMissing = () => {
		if (typeof window.showPage !== 'function') {
			window.showPage = function (slug) {
				document.querySelectorAll('.app-page').forEach(el => el.setAttribute('hidden', ''));
				const target = document.querySelector(`[data-page="${slug}"]`);
				if (target) target.removeAttribute('hidden');
				document.querySelectorAll('.nav-switch-btn').forEach(btn => {
					const active = btn.dataset.navBtn === slug;
					btn.classList.toggle('bg-primary', active);
					btn.classList.toggle('text-on-primary', active);
					btn.classList.toggle('bg-white', !active);
					btn.classList.toggle('text-on-surface-variant', !active);
					btn.classList.toggle('border', !active);
					btn.classList.toggle('border-outline-variant', !active);
				});
				window.scrollTo({ top: 0, behavior: 'instant' });
			};
		}
	};

	const setupTextSearch = () => {
		const searchInput = document.querySelector('input[type="text"]');
		if (!searchInput) return;
		const rows = document.querySelectorAll('tbody tr');
		searchInput.addEventListener('input', (event) => {
			const term = event.target.value.toLowerCase();
			rows.forEach(row => {
				row.style.display = row.innerText.toLowerCase().includes(term) ? '' : 'none';
			});
		});
	};

	const setupMetricHover = () => {
		document.querySelectorAll('.metric-card-hover').forEach(card => {
			card.addEventListener('mouseenter', () => card.classList.add('hovered'));
			card.addEventListener('mouseleave', () => card.classList.remove('hovered'));
		});
	};

	const setupIconInteractions = () => {
		document.querySelectorAll('.material-symbols-outlined').forEach(icon => {
			icon.addEventListener('mouseover', () => {
				icon.style.fontVariationSettings = "'FILL' 1, 'wght' 400";
			});
			icon.addEventListener('mouseout', () => {
				icon.style.fontVariationSettings = "'FILL' 0, 'wght' 400";
			});
		});
	};

	const setupTimelineReveal = () => {
		const timelineItems = document.querySelectorAll('.timeline-line > div');
		if (!timelineItems.length) return;
		const observer = new IntersectionObserver((entries) => {
			entries.forEach(entry => {
				if (entry.isIntersecting) {
					entry.target.classList.add('opacity-100');
					entry.target.classList.remove('translate-y-4');
				}
			});
		}, { threshold: 0.1 });

		timelineItems.forEach(item => {
			item.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-4');
			observer.observe(item);
		});
	};

	const setupRoleSelection = () => {
		if (typeof window.selectRole === 'function') return;
		window.selectRole = function (role, element) {
			document.querySelectorAll('.role-button').forEach(btn => btn.classList.remove('active'));
			element.classList.add('active');
			const credentialSection = document.getElementById('credentialSection');
			if (credentialSection) {
				credentialSection.classList.remove('opacity-40', 'pointer-events-none');
			}
			const emailInput = document.getElementById('email');
			if (emailInput) emailInput.focus();
		};
	};

	showPageIfMissing();
	setupTextSearch();
	setupMetricHover();
	setupIconInteractions();
	setupTimelineReveal();
	setupRoleSelection();

	document.addEventListener('click', (event) => {
		const link = event.target.closest('[data-goto]');
		if (!link) return;
		event.preventDefault();
		if (typeof window.showPage === 'function') {
			window.showPage(link.dataset.goto);
		}
	});
});