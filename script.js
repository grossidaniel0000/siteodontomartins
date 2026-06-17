// Initialize Lucide Icons
document.addEventListener("DOMContentLoaded", () => {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    initNavigation();
    initBeforeAfterSlider();
    initFaqAccordion();
    initScrollEffects();
});

/* ==========================================================================
   Navigation (Mobile Menu & Scroll highlight)
   ========================================================================== */
function initNavigation() {
    const hamburgerBtn = document.getElementById("hamburger-btn");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");
    const header = document.getElementById("navbar");
    
    // Toggle Mobile Menu
    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener("click", () => {
            const isExpanded = hamburgerBtn.getAttribute("aria-expanded") === "true";
            hamburgerBtn.setAttribute("aria-expanded", !isExpanded);
            hamburgerBtn.classList.toggle("active");
            navMenu.classList.toggle("active");
        });
    }
    
    // Close Mobile Menu when link clicked
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (navMenu.classList.contains("active")) {
                hamburgerBtn.setAttribute("aria-expanded", "false");
                hamburgerBtn.classList.remove("active");
                navMenu.classList.remove("active");
            }
        });
    });

    // Sticky Header Scroll
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
}

/* ==========================================================================
   Before/After Slider
   ========================================================================== */
function initBeforeAfterSlider() {
    const rangeInput = document.getElementById("before-after-range");
    const foregroundImg = document.getElementById("slider-foreground");
    const dividerLine = document.getElementById("slider-divider-line");
    
    if (rangeInput && foregroundImg && dividerLine) {
        const updateSlider = (val) => {
            foregroundImg.style.width = `${val}%`;
            dividerLine.style.left = `${val}%`;
        };
        
        rangeInput.addEventListener("input", (e) => {
            updateSlider(e.target.value);
        });
        
        // Touch support optimization
        rangeInput.addEventListener("touchmove", (e) => {
            updateSlider(e.target.value);
        });
    }
}

/* ==========================================================================
   FAQ Accordion
   ========================================================================== */
function initFaqAccordion() {
    const questions = document.querySelectorAll(".faq-question");
    
    questions.forEach(question => {
        question.addEventListener("click", () => {
            const item = question.parentElement;
            const answer = question.nextElementSibling;
            const isExpanded = question.getAttribute("aria-expanded") === "true";
            
            // Close all other items
            document.querySelectorAll(".faq-item").forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove("active");
                    otherItem.querySelector(".faq-question").setAttribute("aria-expanded", "false");
                    otherItem.querySelector(".faq-answer").style.maxHeight = null;
                }
            });
            
            // Toggle current item
            item.classList.toggle("active");
            question.setAttribute("aria-expanded", !isExpanded);
            
            if (item.classList.contains("active")) {
                answer.style.maxHeight = answer.scrollHeight + "px";
            } else {
                answer.style.maxHeight = null;
            }
        });
    });
}

/* ==========================================================================
   Scroll Effects (Active Navigation Section)
   ========================================================================== */
function initScrollEffects() {
    const sections = document.querySelectorAll("section[id], header");
    const navLinks = document.querySelectorAll(".nav-link");
    
    window.addEventListener("scroll", () => {
        let currentSectionId = "";
        const scrollPosition = window.scrollY + 200; // Offset for headers
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute("id");
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove("active");
            const href = link.getAttribute("href");
            if (href === "#" && !currentSectionId) {
                link.classList.add("active");
            } else if (href === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    });
}
