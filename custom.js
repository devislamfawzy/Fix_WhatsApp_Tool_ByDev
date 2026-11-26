(function () {
	"use strict";

	// Theme persistence & toggle
	const root = document.documentElement;
	const themeToggle = document.getElementById("themeToggle");

	function updateThemeButton(theme) {
		if (!themeToggle) return;
		const isDark = theme === "dark";
		themeToggle.setAttribute("aria-pressed", String(isDark));
		themeToggle.setAttribute("aria-label", isDark ? "تبديل إلى الوضع الفاتح" : "تبديل إلى الوضع الداكن");
		themeToggle.setAttribute("title", isDark ? "الوضع الفاتح" : "الوضع الداكن");
	}

	updateThemeButton(root.getAttribute("data-theme") || "dark");

	if (themeToggle) {
		themeToggle.addEventListener("click", function () {
			const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
			const next = current === "dark" ? "light" : "dark";
			root.setAttribute("data-theme", next);
			try {
				localStorage.setItem("theme_v1", next);
			} catch (e) {
				// Ignore storage access errors in restricted contexts
			}
			updateThemeButton(next);
		});
	}

	// Sticky navbar elevation on scroll
	const header = document.querySelector(".site-header");
	function syncHeaderScroll() {
		if (!header) return;
		if (window.scrollY > 12) {
			header.classList.add("is-scrolled");
		} else {
			header.classList.remove("is-scrolled");
		}
	}
	syncHeaderScroll();
	window.addEventListener("scroll", syncHeaderScroll, { passive: true });

	// Mobile navigation drawer
	const menuToggle = document.getElementById("menuToggle");
	const navLinks = document.getElementById("primaryNav");

	function closeMobileMenu() {
		if (!menuToggle || !navLinks) return;
		navLinks.classList.remove("is-open");
		menuToggle.setAttribute("aria-expanded", "false");
	}

	if (menuToggle && navLinks) {
		menuToggle.addEventListener("click", function () {
			const isOpen = navLinks.classList.toggle("is-open");
			menuToggle.setAttribute("aria-expanded", String(isOpen));
		});

		navLinks.querySelectorAll("a").forEach(function (link) {
			link.addEventListener("click", closeMobileMenu);
		});

		document.addEventListener("keydown", function (e) {
			if (e.key === "Escape") {
				closeMobileMenu();
			}
		});
	}

	// Active section highlight for in-page anchor links
	const sectionLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
	if (sectionLinks.length) {
		const sections = sectionLinks
			.map(function (link) {
				const target = document.querySelector(link.getAttribute("href"));
				return target ? { link: link, section: target } : null;
			})
			.filter(Boolean);

		function updateActiveSection() {
			const offset = window.scrollY + 120;
			let activeEntry = sections[0];

			for (let i = 0; i < sections.length; i++) {
				if (sections[i].section.offsetTop <= offset) {
					activeEntry = sections[i];
				}
			}

			sections.forEach(function (entry) {
				entry.link.classList.toggle("is-active", entry === activeEntry);
			});
		}

		updateActiveSection();
		window.addEventListener("scroll", updateActiveSection, { passive: true });
	}

	// Subtle scroll reveal via IntersectionObserver
	const revealElements = document.querySelectorAll("[data-reveal]");
	if (revealElements.length) {
		if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			const observer = new IntersectionObserver(
				function (entries) {
					entries.forEach(function (entry) {
						if (entry.isIntersecting) {
							entry.target.classList.add("is-visible");
							observer.unobserve(entry.target);
						}
					});
				},
				{ threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
			);

			revealElements.forEach(function (el) {
				observer.observe(el);
			});
		} else {
			revealElements.forEach(function (el) {
				el.classList.add("is-visible");
			});
		}
	}
})();
