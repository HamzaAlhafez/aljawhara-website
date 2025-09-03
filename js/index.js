// ==================== Hero Typewriter Effect ====================
const heroTitle = document.querySelector(".hero h1");
if (heroTitle) {
    const text = "نصنع الجسور بين الأسواق"; // ✅ Text to display with typewriter effect
    let i = 0;
    heroTitle.textContent = ""; // ✅ Clear current text before starting

    function typeWriter() {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i); // ✅ Add one character at a time
            i++;
            setTimeout(typeWriter, 100); // ✅ Writing speed (100ms)
        }
    }

    typeWriter(); // ✅ Start typewriter animation
}

// ==================== Show Cards on Scroll (Fade-in) ====================
const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {
    const triggerBottom = window.innerHeight * 0.9; // ✅ Trigger point for showing cards
    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        if (cardTop < triggerBottom) {
            card.classList.add("show"); // ✅ Add class to reveal card
        }
    });
});

// ==================== Fade-in Effects using IntersectionObserver ====================
document.addEventListener("DOMContentLoaded", () => {
    const faders = document.querySelectorAll(".fade-in, .about p i, .about h2 i");

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show"); // ✅ Add class when element is visible
                observer.unobserve(entry.target);   // ✅ Observe element only once
            }
        });
    }, { threshold: 0.2 });

    faders.forEach(fade => observer.observe(fade));
});