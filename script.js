// ================= 3. Scroll Animations =================
function initScrollAnimations() {
    const animateElements = document.querySelectorAll('[data-animate]');
    if (!animateElements.length) return;

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        animateElements.forEach((el) => observer.observe(el));
    } else {
        animateElements.forEach((el) => el.classList.add('animated'));
    }
}

// ================= 4. Dynamic Year & Init =================
document.addEventListener('DOMContentLoaded', () => {
    const yearSpan = document.getElementById('currentYear');
    const currentYear = String(new Date().getFullYear());
    if (yearSpan && yearSpan.textContent !== currentYear) {
        yearSpan.textContent = currentYear;
    }

    initScrollAnimations();
});
