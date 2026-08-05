/* Scroll Animation Observer */
document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        threshold: 0.1, // Trigger when 10% of element is visible
        rootMargin: '0px 0px -50px 0px' // Offset a bit so it triggers before bottom
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing once animated
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // Elements to animate
    const hiddenElements = document.querySelectorAll('.reveal, .slide-left, .slide-right, .zoom-in');
    hiddenElements.forEach((el) => observer.observe(el));

    // --- Back to Top Feature ---
    const btn = document.createElement('button');
    btn.id = 'backToTop';
    btn.innerHTML = '⬆';
    btn.title = 'Go to top';
    document.body.appendChild(btn);

    window.addEventListener('scroll', () => {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            btn.classList.add('show');
        } else {
            btn.classList.remove('show');
        }
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
