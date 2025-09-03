


// Load header and footer asynchronously
async function loadPartials() {
    // ✅ Fetch header and footer content
    const headerHTML = await fetch("html/header.html").then(res => res.text());
    const footerHTML = await fetch("html/footer.html").then(res => res.text());

    // ✅ Insert into the page
    document.getElementById("header").innerHTML = headerHTML;
    document.getElementById("footer").innerHTML = footerHTML;

    // ==================== Mobile Menu ====================
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    const mainHeader = document.querySelector(".main-header");

    if (menuToggle && navLinks) {
        // ✅ Toggle mobile menu open/close
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("open");
            menuToggle.classList.toggle("active");

            // ✅ Prevent body scroll when menu is open
            document.body.style.overflow = navLinks.classList.contains("open") ? "hidden" : "auto";
        });

        // ✅ Close menu when clicking outside
        document.addEventListener("click", (e) => {
            if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
                navLinks.classList.remove("open");
                menuToggle.classList.remove("active");
                document.body.style.overflow = "auto";
            }
        });

        // ✅ Close menu on ESC key
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && navLinks.classList.contains("open")) {
                navLinks.classList.remove("open");
                menuToggle.classList.remove("active");
                document.body.style.overflow = "auto";
            }
        });

        // ✅ Close menu when clicking a link (mobile)
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                menuToggle.classList.remove("active");
                document.body.style.overflow = "auto";
            });
        });

        // ✅ Close menu when clicking the overlay
        navLinks.addEventListener("click", (e) => {
            if (e.target === navLinks && window.innerWidth <= 768) {
                navLinks.classList.remove("open");
                menuToggle.classList.remove("active");
                document.body.style.overflow = "auto";
            }
        });
    }

    // ==================== Header Scroll Effect ====================
    if (mainHeader) {
        window.addEventListener("scroll", () => {
            // ✅ Add 'scrolled' class after scrolling down
            if (window.scrollY > 50) {
                mainHeader.classList.add("scrolled");
            } else {
                mainHeader.classList.remove("scrolled");
            }
        });
    }

    // ==================== Close Menu on Resize ====================
    window.addEventListener("resize", () => {
        if (window.innerWidth > 768 && navLinks && navLinks.classList.contains("open")) {
            navLinks.classList.remove("open");
            menuToggle.classList.remove("active");
            document.body.style.overflow = "auto";
        }
    });

    // ==================== Smooth Scroll for Internal Links ====================
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", (e) => {
            const targetId = link.getAttribute("href");
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                e.preventDefault();

                // ✅ Calculate target position considering header height
                const headerHeight = mainHeader ? mainHeader.offsetHeight : 0;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;


// ✅ Smooth scroll
                window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth"
                });

                // ✅ Close mobile menu after clicking a link
                if (navLinks.classList.contains("open")) {
                    navLinks.classList.remove("open");
                    menuToggle.classList.remove("active");
                    document.body.style.overflow = "auto";
                }
            }
        });
    });


}

// Run on page load
loadPartials();