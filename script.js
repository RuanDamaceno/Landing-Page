document.addEventListener("DOMContentLoaded", () => {

    // Back to top button visibility logic
    const fabTop = document.getElementById("fabTop");
    let isClicking = false;

    window.addEventListener("scroll", () => {
        if (fabTop) {
            if (window.scrollY > 300) {
                fabTop.style.opacity = "1";
                fabTop.style.pointerEvents = "auto";
            } else {
                fabTop.style.opacity = "0";
                fabTop.style.pointerEvents = "none";
            }
        }
    });

    // Smooth Scrolling for all links mapped to IDs
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                let offsetTop = targetElement.getBoundingClientRect().top + window.scrollY;
                window.scrollTo({
                    top: offsetTop,
                    behavior: "smooth"
                });
            }
        });
    });

    // Initial state for fabTop
    if (fabTop) {
        fabTop.style.opacity = "0";
        fabTop.style.pointerEvents = "none";
        fabTop.style.transition = "opacity 0.3s ease";
    }

    // Transformation Gallery Slider Logic
    const track = document.getElementById("carousel-track");
    const dotsContainer = document.getElementById("slider-dots");
    const dots = dotsContainer ? dotsContainer.querySelectorAll(".slider-line") : [];
    const cards = track ? track.querySelectorAll(".card") : [];

    let currentSlide = 0;
    if (track && dots.length > 0 && cards.length > 0) {

        setInterval(() => {
            console.log(isClicking);
            if (isClicking) return;

            if (currentSlide === cards.length - 1) {
                currentSlide = 0;
            } else {
                currentSlide++;
            }
            track.scrollTo({
                left: cards[currentSlide].offsetLeft - track.offsetLeft,
                behavior: "smooth"
            });
        }, 3000);
        // Click on dots to scroll
        dots.forEach((dot, index) => {
            dot.addEventListener("click", () => {
                isClicking = true;
                const card = cards[index];
                if (card) {
                    const scrollValue = card.offsetLeft - track.offsetLeft;
                    track.scrollTo({
                        left: scrollValue,
                        behavior: "smooth"
                    });
                }
                setTimeout(() => {
                    isClicking = false;
                }, 1500);
            });
        });

        // Update dots while scrolling
        track.addEventListener("scroll", () => {
            isClicking = true;
            const scrollLeft = track.scrollLeft;
            const containerWidth = track.offsetWidth;

            // Find which card is closest to the left edge
            let activeIndex = 0;
            let minDiff = Math.abs(scrollLeft - (cards[0].offsetLeft - track.offsetLeft));

            cards.forEach((card, i) => {
                const diff = Math.abs(scrollLeft - (card.offsetLeft - track.offsetLeft));
                if (diff < minDiff) {
                    minDiff = diff;
                    activeIndex = i;
                }
            });

            setTimeout(() => {
                isClicking = false;
            }, 1500);

            dots.forEach((dot, index) => {
                if (index === activeIndex) {
                    dot.classList.add("active");
                } else {
                    dot.classList.remove("active");
                }
            });
        });
    }
});
