// =====================================
// FAISAL PORTFOLIO - VERSION 1.1
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    initializeTypingEffect();
    initializeScrollProgressBar();
    initializeCounterAnimation();
    initializeRevealAnimations();
    initializeBackToTopButton();
    initializeSmoothScrolling();
    initializeNavbarEffects();
    initializeMobileMenu();
    initializeContactFormValidation();

    if (window.innerWidth > 768) {
        initializeCustomCursor();
        initializeParallaxEffects();
        initializeTiltEffect();
    }

    initializeParticleSystem();

    const year = document.getElementById("year");
    if (year) {
        year.textContent = new Date().getFullYear();
    }

});

// =====================================
// TYPING EFFECT
// =====================================

function initializeTypingEffect() {

    const typingText =
        document.querySelector(".typing-text");

    if (!typingText) return;

    const words = [
        "Java Full Stack Developer",
        "WordPress Developer",
        "Software Engineer",
        "SEO Enthusiast"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function type() {

        const currentWord = words[wordIndex];

        if (deleting) {
            typingText.textContent =
                currentWord.substring(0, charIndex--);
        } else {
            typingText.textContent =
                currentWord.substring(0, charIndex++);
        }

        let speed = deleting ? 60 : 100;

        if (!deleting && charIndex > currentWord.length) {
            deleting = true;
            speed = 1500;
        }

        if (deleting && charIndex < 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            charIndex = 0;
        }

        setTimeout(type, speed);
    }

    type();
}

// =====================================
// SCROLL PROGRESS BAR
// =====================================

function initializeScrollProgressBar() {

    const progressBar =
        document.querySelector(".scroll-progress-bar");

    if (!progressBar) return;

    window.addEventListener("scroll", () => {

        const totalHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress =
            (window.scrollY / totalHeight) * 100;

        progressBar.style.width = progress + "%";

    });

}

// =====================================
// CUSTOM CURSOR
// =====================================

function initializeCustomCursor() {

    const cursor =
        document.querySelector(".cursor");

    const trail =
        document.querySelector(".cursor-trail");

    if (!cursor || !trail) return;

    document.addEventListener("mousemove", (e) => {

        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";

        setTimeout(() => {

            trail.style.left = e.clientX + "px";
            trail.style.top = e.clientY + "px";

        }, 70);

    });

}

// =====================================
// COUNTERS
// =====================================

function initializeCounterAnimation() {

    const counters =
        document.querySelectorAll(".counter");

    const observer =
        new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const counter = entry.target;
                const target =
                    parseInt(counter.dataset.target);

                let current = 0;

                const updateCounter = () => {

                    const increment =
                        Math.ceil(target / 100);

                    current += increment;

                    if (current >= target) {

                        counter.textContent =
                            target + "+";

                    } else {

                        counter.textContent =
                            current;

                        requestAnimationFrame(
                            updateCounter
                        );

                    }
                };

                updateCounter();
                observer.unobserve(counter);

            });

        }, {
            threshold: 0.3
        });

    counters.forEach(counter =>
        observer.observe(counter)
    );

}

// =====================================
// SCROLL REVEAL
// =====================================

function initializeRevealAnimations() {

    const elements =
        document.querySelectorAll(
            ".skill-card, .service-card, .project-card, .timeline-item, .stat-card"
        );

    const observer =
        new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                }

            });

        }, {
            threshold: 0.2
        });

    elements.forEach(el => {

        el.classList.add("reveal");
        observer.observe(el);

    });

}

// =====================================
// BACK TO TOP
// =====================================

function initializeBackToTopButton() {

    const button =
        document.querySelector(".back-to-top");

    if (!button) return;

    button.style.display = "none";

    window.addEventListener("scroll", () => {

        button.style.display =
            window.scrollY > 400
                ? "block"
                : "none";

    });

    button.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

// =====================================
// SMOOTH SCROLLING
// =====================================

function initializeSmoothScrolling() {

    document
        .querySelectorAll('a[href^="#"]')
        .forEach(link => {

            link.addEventListener("click", function (e) {

                const target =
                    document.querySelector(
                        this.getAttribute("href")
                    );

                if (!target) return;

                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });

            });

        });

}

// =====================================
// NAVBAR EFFECT
// =====================================

function initializeNavbarEffects() {

    const navbar =
        document.querySelector(".navbar");

    if (!navbar) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 100) {

            navbar.style.background =
                "rgba(2,6,23,.9)";

        } else {

            navbar.style.background =
                "rgba(255,255,255,.08)";

        }

    });

}

// =====================================
// MOBILE MENU
// =====================================

function initializeMobileMenu() {

    const hamburger =
        document.querySelector(".hamburger");

    const nav =
        document.querySelector(".nav-links");

    if (!hamburger || !nav) return;

    hamburger.addEventListener("click", () => {

        if (nav.style.display === "flex") {

            nav.style.display = "none";

        } else {

            nav.style.display = "flex";
            nav.style.flexDirection = "column";
            nav.style.position = "absolute";
            nav.style.top = "80px";

            nav.style.zIndex = "10000";
            nav.style.width = "220px";

            nav.style.right = "20px";
            nav.style.padding = "20px";
            nav.style.borderRadius = "15px";
            nav.style.background =
                "rgba(2,6,23,.95)";

        }

    });

    document
        .querySelectorAll(".nav-links a")
        .forEach(link => {

            link.addEventListener("click", () => {

                if (window.innerWidth <= 992) {
                    nav.style.display = "none";
                }

            });

        });

}

// =====================================
// PARALLAX
// =====================================

function initializeParallaxEffects() {

    shape1.style.transform =
        `translate(${x}px, ${y}px)`;

    shape2.style.transform =
        `translate(${-x}px, ${-y}px)`;

    shape3.style.transform =
        `translate(${x / 2}px, ${-y / 2}px)`;


    window.addEventListener("mousemove", (e) => {

        const x = e.clientX / 50;
        const y = e.clientY / 50;

        if (shape1)
            shape1.style.transform =
                `translate(${x}px, ${y}px)`;

        if (shape2)
            shape2.style.transform =
                `translate(${-x}px, ${-y}px)`;

        if (shape3)
            shape3.style.transform =
                `translate(${x / 2}px, ${-y / 2}px)`;

    });

}

// =====================================
// TILT EFFECT
// =====================================

function initializeTiltEffect() {

    const cards =
        document.querySelectorAll(
            ".skill-card, .service-card, .project-card"
        );

    cards.forEach(card => {

        card.addEventListener("mousemove", e => {

            const rect =
                card.getBoundingClientRect();

            const x =
                e.clientX - rect.left;

            const y =
                e.clientY - rect.top;

            const rotateY =
                ((x / rect.width) - 0.5) * 8;

            const rotateX =
                ((y / rect.height) - 0.5) * -8;

            card.style.transform =
                `perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)`;

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform =
                `perspective(1000px)
 rotateX(${rotateX}deg)
 rotateY(${rotateY}deg)`;

        });

    });

}

// =====================================
// PARTICLES
// =====================================

function initializeParticleSystem() {

    const container =
        document.getElementById(
            "particles-container"
        );

    if (!container) return;

    for (let i = 0; i < 35; i++) {

        const particle =
            document.createElement("span");

        const size =
            Math.random() * 4 + 2;

        particle.style.width =
            size + "px";

        particle.style.height =
            size + "px";

        particle.style.position =
            "absolute";

        particle.style.left =
            Math.random() * 100 + "%";

        particle.style.top =
            Math.random() * 100 + "%";

        particle.style.borderRadius =
            "50%";

        particle.style.background =
            "rgba(56,189,248,.6)";

        particle.style.animation =
            `floatingParticle ${8 + Math.random() * 8
            }s linear infinite`;

        container.appendChild(
            particle
        );

    }

}

// =====================================
// FORM VALIDATION
// =====================================

function initializeContactFormValidation() {

    const form =
        document.querySelector(
            ".contact-form"
        );

    if (!form) return;

    form.addEventListener(
        "submit",
        function () {

            alert(
                "✅ Thank you for contacting me. Your message has been sent successfully."
            );

        }
    );

}

// =====================================
// PAGE LOAD
// =====================================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});

// =====================================
// CONSOLE
// =====================================

console.log(
    "Faisal Portfolio Loaded Successfully"
);