
// Typing animation
const typingText = document.getElementById("typingText");
const roles = ["Web Developer", "Python Developer", "Computer Science Student"];
let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeRole() {
    if (!typingText) return;
    const currentRole = roles[roleIndex];

    if (!deleting) {
        typingText.textContent = currentRole.substring(0, characterIndex + 1);
        characterIndex++;
        if (characterIndex === currentRole.length) {
            deleting = true;
            setTimeout(typeRole, 1400);
            return;
        }
    } else {
        typingText.textContent = currentRole.substring(0, characterIndex - 1);
        characterIndex--;
        if (characterIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }
    setTimeout(typeRole, deleting ? 55 : 100);
}
typeRole();

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");
        menuToggle.textContent = navLinks.classList.contains("open") ? "✕" : "☰";
    });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuToggle.textContent = "☰";
        });
    });
}

// Skill filters
const skillButtons = document.querySelectorAll("#skillFilters .filter-btn");
const skillCards = document.querySelectorAll(".skill-card");

skillButtons.forEach(button => {
    button.addEventListener("click", () => {
        skillButtons.forEach(item => item.classList.remove("active"));
        button.classList.add("active");

        const filter = button.dataset.filter;
        skillCards.forEach(card => {
            card.classList.toggle(
                "hidden",
                filter !== "all" && card.dataset.category !== filter
            );
        });
    });
});

// Scroll reveal
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => {
    revealObserver.observe(element);
});

// Active navigation
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
    let current = "home";
    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 150) {
            current = section.id;
        }
    });

    navItems.forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${current}`
        );
    });

    const backToTop = document.getElementById("backToTop");
    if (backToTop) {
        backToTop.classList.toggle("show", window.scrollY > 400);
    }
});

// Back to top
const backToTop = document.getElementById("backToTop");
if (backToTop) {
    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// Contact form
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const submitButton = document.getElementById("submitButton");

if (contactForm) {
    contactForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Sending...";
        }

        if (formMessage) formMessage.textContent = "";

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: new FormData(contactForm)
            });

            const result = await response.json();

            if (result.success) {
                formMessage.textContent = "Message sent successfully!";
                contactForm.reset();
            } else {
                formMessage.textContent = "Unable to send. Please try again.";
            }
        } catch (error) {
            formMessage.textContent = "Something went wrong. Please try again.";
        } finally {
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = "Send Message ↗";
            }
        }
    });
}

// Footer year
const currentYear = document.getElementById("currentYear");
if (currentYear) currentYear.textContent = new Date().getFullYear();
