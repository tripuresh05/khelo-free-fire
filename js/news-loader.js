document.addEventListener('DOMContentLoaded', () => {
    const loadMoreBtn = document.querySelector('.load-more-btn');
    const hiddenItems = document.querySelectorAll('.news-item-hidden');
    let currentIndex = 0;
    const itemsPerLoad = 3;

    if (loadMoreBtn && hiddenItems.length > 0) {
        loadMoreBtn.addEventListener('click', () => {
            const itemsToReveal = Array.from(hiddenItems).slice(currentIndex, currentIndex + itemsPerLoad);

            itemsToReveal.forEach((item, index) => {
                // Remove hidden class
                item.style.display = 'block';
                item.classList.remove('news-item-hidden');

                // Add a small delay for staggered animation effect
                setTimeout(() => {
                    item.classList.add('active');
                }, index * 100);
            });

            currentIndex += itemsPerLoad;

            // Hide button if no more items
            if (currentIndex >= hiddenItems.length) {
                loadMoreBtn.style.display = 'none';
            }
        });
    } else {
        // If no hidden items, hide button immediately
        if (loadMoreBtn) loadMoreBtn.style.display = 'none';
    }

    // Initial check for viewport animations for existing items
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });
});
