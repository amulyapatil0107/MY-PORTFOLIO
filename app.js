document.addEventListener("DOMContentLoaded", () => {
    // Check if configuration exists
    if (typeof PORTFOLIO_CONFIG === "undefined") {
        console.error("PORTFOLIO_CONFIG is not defined! Please make sure config.js is loaded first.");
        return;
    }

    const config = PORTFOLIO_CONFIG;

    // ==========================================================================
    // 1. POPULATE CONTENT DYNAMICALLY FROM CONFIG
    // ==========================================================================
    
    // Header Logo
    document.getElementById("nav-logo-name").textContent = config.profile.name; // "Amulya Patil"

    // Hero Section
    document.getElementById("hero-name").textContent = config.profile.name;
    document.getElementById("hero-title").textContent = config.profile.title;
    document.getElementById("hero-bio").textContent = config.profile.bio;

    // About Section
    document.getElementById("about-detailed-bio").textContent = config.profile.bio;
    document.getElementById("about-college").textContent = config.profile.college;
    document.getElementById("stat-projects-count").textContent = `${config.projects.length}+`;

    // Social Links
    const socialContainer = document.getElementById("about-socials");
    const contactSocialContainer = document.getElementById("contact-socials-icons");
    
    const socialLinks = [
        { url: config.profile.github, icon: "fab fa-github", label: "GitHub" },
        { url: config.profile.linkedin, icon: "fab fa-linkedin-in", label: "LinkedIn" }
    ];

    socialLinks.forEach(link => {
        if (link.url) {
            // About section social buttons
            const aButton = document.createElement("a");
            aButton.href = link.url;
            aButton.target = "_blank";
            aButton.rel = "noopener noreferrer";
            aButton.className = "social-btn";
            aButton.ariaLabel = link.label;
            aButton.innerHTML = `<i class="${link.icon}"></i>`;
            socialContainer.appendChild(aButton);

            // Contact section social buttons
            const contactAButton = document.createElement("a");
            contactAButton.href = link.url;
            contactAButton.target = "_blank";
            contactAButton.rel = "noopener noreferrer";
            contactAButton.className = "social-btn";
            contactAButton.ariaLabel = link.label;
            contactAButton.innerHTML = `<i class="${link.icon}"></i>`;
            contactSocialContainer.appendChild(contactAButton);
        }
    });

    // Contact Details
    document.getElementById("contact-email").textContent = config.profile.email;
    document.getElementById("contact-email").href = `mailto:${config.profile.email}`;
    document.getElementById("contact-location").textContent = config.profile.location;

    // Render Skills
    const skillsGrid = document.getElementById("skills-grid");
    config.skills.forEach(skill => {
        const card = document.createElement("div");
        card.className = "skill-card";
        
        card.innerHTML = `
            <div class="skill-info">
                <div class="skill-icon-wrapper">
                    <i class="${skill.icon || 'fas fa-code'}"></i>
                </div>
                <div>
                    <span class="skill-type">${skill.category}</span>
                    <h3 class="skill-name">${skill.name}</h3>
                </div>
            </div>
            <div class="skill-progress-bar">
                <div class="skill-progress-fill" data-level="${skill.level}"></div>
            </div>
            <span class="skill-percentage">${skill.level}%</span>
        `;
        skillsGrid.appendChild(card);
    });

    // Render Experience Timeline
    const timelineContainer = document.getElementById("timeline-container");
    config.experience.forEach(exp => {
        const item = document.createElement("div");
        item.className = "timeline-item";
        
        item.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <div class="timeline-header">
                    <div>
                        <h3 class="timeline-role">${exp.role}</h3>
                        <span class="timeline-org">${exp.organization}</span>
                    </div>
                    <span class="timeline-period">${exp.period}</span>
                </div>
                <p class="timeline-desc">${exp.description}</p>
            </div>
        `;
        timelineContainer.appendChild(item);
    });

    // Render Projects
    const projectsGrid = document.getElementById("projects-grid");
    
    function renderProjects(filter = "all") {
        projectsGrid.innerHTML = "";
        
        const filteredProjects = filter === "all" 
            ? config.projects 
            : config.projects.filter(p => p.language.toLowerCase() === filter.toLowerCase());

        filteredProjects.forEach(project => {
            const card = document.createElement("div");
            card.className = "glass-card project-card";
            card.setAttribute("data-lang", project.language);
            
            // Build tags markup
            const tagsMarkup = project.tags 
                ? project.tags.map(t => `<span class="project-tag">#${t}</span>`).join(" ") 
                : `<span class="project-tag">#${project.language}</span>`;

            card.innerHTML = `
                <div class="project-body">
                    <span class="project-lang-badge">${project.language}</span>
                    <h3 class="project-title">${project.name}</h3>
                    <p class="project-desc">${project.description}</p>
                    <div class="project-tags">
                        ${tagsMarkup}
                    </div>
                </div>
                <div class="project-footer">
                    <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="project-link">
                        <i class="fab fa-github"></i> Repository <i class="fas fa-external-link-alt"></i>
                    </a>
                </div>
            `;
            projectsGrid.appendChild(card);
        });
    }
    
    // Initial Projects Render
    renderProjects();


    // ==========================================================================
    // 2. INTERACTIVE EFFECTS & LOGIC
    // ==========================================================================

    // Cursor Glow Tracking
    const cursorGlow = document.getElementById("cursor-glow");
    
    document.addEventListener("mousemove", (e) => {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
        cursorGlow.style.opacity = "1";
    });

    document.addEventListener("mouseleave", () => {
        cursorGlow.style.opacity = "0";
    });

    // Header Scroll Effect
    const header = document.querySelector(".header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // Mobile Navigation Menu Toggle
    const mobileToggle = document.getElementById("mobile-toggle");
    const navMenu = document.getElementById("nav-menu");
    
    mobileToggle.addEventListener("click", () => {
        navMenu.classList.toggle("open");
        const icon = mobileToggle.querySelector("i");
        if (navMenu.classList.contains("open")) {
            icon.className = "fas fa-times";
        } else {
            icon.className = "fas fa-bars";
        }
    });

    // Close Menu on Link Click (Mobile)
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            mobileToggle.querySelector("i").className = "fas fa-bars";
        });
    });

    // Scroll Active Link Indicator
    const sections = document.querySelectorAll("section");
    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${current}`) {
                link.classList.add("active");
            }
        });
    });

    // Project Filter Buttons Event
    const filterButtons = document.querySelectorAll(".filter-btn");
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const filterValue = btn.getAttribute("data-filter");
            renderProjects(filterValue);
        });
    });

    // Reveal on Scroll Animations (IntersectionObserver)
    const revealElements = document.querySelectorAll(".scroll-reveal");
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                
                // If it is the skills section, animate skill bars
                if (entry.target.id === "skills") {
                    animateSkills();
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Skill Bar Fill Animation
    function animateSkills() {
        const skillFills = document.querySelectorAll(".skill-progress-fill");
        skillFills.forEach(fill => {
            const targetLevel = fill.getAttribute("data-level");
            fill.style.width = `${targetLevel}%`;
        });
    }

    // Contact Form Handler & Toast Notification
    const contactForm = document.getElementById("contact-form");
    const toast = document.getElementById("toast");
    const submitBtn = document.getElementById("form-submit-btn");

    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const name = document.getElementById("form-name").value;
        const email = document.getElementById("form-email").value;
        const message = document.getElementById("form-message").value;

        // Disable submit button and show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = `Sending... <i class="fas fa-spinner fa-spin"></i>`;
        
        fetch(`https://formsubmit.co/ajax/${config.profile.email}`, {
            method: "POST",
            headers: { 
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                message: message,
                _subject: "New Message from Portfolio Website!"
            })
        })
        .then(response => {
            if (!response.ok) {
                throw new Error("Form submission failed");
            }
            return response.json();
        })
        .then(data => {
            // Show Success Toast
            toast.classList.add("show");
            
            // Restore button and reset form
            submitBtn.disabled = false;
            submitBtn.innerHTML = `Send Message <i class="fas fa-paper-plane"></i>`;
            contactForm.reset();
            
            // Hide Toast after 4 seconds
            setTimeout(() => {
                toast.classList.remove("show");
            }, 4000);
        })
        .catch(err => {
            console.error("Form submission error:", err);
            // Fallback: Show alert on error so the user knows there was a network/sending issue
            alert("Oops! There was an issue sending your message. Please try again or email directly.");
            submitBtn.disabled = false;
            submitBtn.innerHTML = `Send Message <i class="fas fa-paper-plane"></i>`;
        });
    });
});
