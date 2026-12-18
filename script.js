
// =====================================
// 1. TYPING ANIMATION
// =====================================

const typingText = document.getElementById("typingText");

const roles = [
    "Web Developer",
    "Python Developer",
    "Computer Science Student"
];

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
            setTimeout(typeRole, 1300);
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

if (typingText) typeRole();


// =====================================
// 2. MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link, .nav-cta");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    });

    navItems.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
        });
    });
}


// =====================================
// 3. SCROLL REVEAL
// =====================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach(function (element) {
        element.classList.add("visible");
    });
}


// =====================================
// 4. BACK TO TOP
// =====================================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (backToTop) {
        backToTop.classList.toggle("show", window.scrollY > 400);
    }
});

if (backToTop) {
    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// =====================================
// 5. ACTIVE NAVIGATION LINK
// =====================================

const pageSections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-link");

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    navigationLinks.forEach(function (link) {
                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") === "#" + entry.target.id
                        );
                    });
                }
            });
        },
        { rootMargin: "-35% 0px -55% 0px" }
    );

    pageSections.forEach(function (section) {
        sectionObserver.observe(section);
    });
}


// =====================================
// 6. CONTACT FORM - WEB3FORMS
// =====================================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const submitButton = document.getElementById("submitButton");

if (contactForm && formMessage) {
    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        if (!contactForm.reportValidity()) return;

        const originalButtonText = submitButton
            ? submitButton.innerHTML
            : "";

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Sending...";
        }

        formMessage.textContent = "Sending your message...";
        formMessage.style.color = "#62d5ed";

        try {
            const response = await fetch(
                "https://api.web3forms.com/submit",
                {
                    method: "POST",
                    body: new FormData(contactForm)
                }
            );

            const result = await response.json();

            if (response.ok && result.success) {
                formMessage.textContent =
                    "Message sent successfully! Thank you for contacting me.";

                formMessage.style.color = "#5ce0a1";
                contactForm.reset();

            } else {
                formMessage.textContent =
                    result.message || "Message could not be sent. Please try again.";

                formMessage.style.color = "#ff9b9b";
            }

        } catch (error) {
            formMessage.textContent =
                "Network error. Please check your internet connection and try again.";

            formMessage.style.color = "#ff9b9b";

        } finally {
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.innerHTML = originalButtonText;
            }
        }
    });
}


// =====================================
// 7. AUTOMATIC FOOTER YEAR
// =====================================

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

console.log("Sanchita's Portfolio is ready!");
