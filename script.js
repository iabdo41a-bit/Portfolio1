/* =========================================================
   Abdelrahman Farid — Portfolio
   JavaScript: Interactivity, Animations, Particles
   ========================================================= */

'use strict';

/* =========================================================
   1. CERTIFICATES DATA
   ========================================================= */
const certificates = [
    {
        id: 1,
        title: 'Cybersecurity Awareness',
        issuer: 'HP LIFE',
        category: 'cybersecurity',
        categoryLabel: 'Cybersecurity',
        icon: 'fa-shield-halved',
        date: '2024',
        description: 'Foundational training in cybersecurity awareness, common threats, safe online practices, and protecting digital assets.'
    },
    {
        id: 2,
        title: 'Data Science & Analytics',
        issuer: 'HP LIFE',
        category: 'ai',
        categoryLabel: 'AI & Data',
        icon: 'fa-chart-line',
        date: '2024',
        description: 'Core concepts in data science, data analytics workflows, and turning raw data into actionable insights.'
    },
    {
        id: 3,
        title: 'Effective Presentations',
        issuer: 'HP LIFE',
        category: 'professional',
        categoryLabel: 'Professional',
        icon: 'fa-presentation-screen',
        date: '2024',
        description: 'Skills for designing and delivering impactful presentations with clarity, structure, and confidence.'
    },
    {
        id: 4,
        title: 'Professional Networking',
        issuer: 'HP LIFE',
        category: 'professional',
        categoryLabel: 'Professional',
        icon: 'fa-people-group',
        date: '2024',
        description: 'Building meaningful professional relationships, online presence, and career networking strategies.'
    },
    {
        id: 5,
        title: 'AWS Networking Basics',
        issuer: 'Amazon Web Services',
        category: 'cloud',
        categoryLabel: 'Cloud',
        icon: 'fa-network-wired',
        date: '2024',
        description: 'Networking fundamentals on AWS — VPCs, subnets, routing, security groups, and cloud connectivity.'
    },
    {
        id: 6,
        title: 'AWS Getting Started with DevOps',
        issuer: 'Amazon Web Services',
        category: 'cloud',
        categoryLabel: 'Cloud',
        icon: 'fa-infinity',
        date: '2024',
        description: 'Introduction to DevOps culture, practices, and AWS tools that bridge development and operations.'
    },
    {
        id: 7,
        title: 'AWS Introduction to Generative AI',
        issuer: 'Amazon Web Services',
        category: 'ai',
        categoryLabel: 'AI & Data',
        icon: 'fa-wand-magic-sparkles',
        date: '2024',
        description: 'Exploring the foundations of generative AI, large language models, and AWS generative AI services.'
    },
    {
        id: 8,
        title: 'AWS Job Roles in Cloud',
        issuer: 'Amazon Web Services',
        category: 'cloud',
        categoryLabel: 'Cloud',
        icon: 'fa-briefcase',
        date: '2024',
        description: 'A guide to cloud career paths, in-demand AWS job roles, and required skills for each.'
    },
    {
        id: 9,
        title: 'Machine Learning Fundamentals',
        issuer: 'Udacity / Industry',
        category: 'ai',
        categoryLabel: 'AI & Data',
        icon: 'fa-brain',
        date: '2024',
        description: 'Core machine learning concepts, supervised and unsupervised learning, and model evaluation basics.'
    },
    {
        id: 10,
        title: 'Microsoft AI Concepts',
        issuer: 'Microsoft',
        category: 'ai',
        categoryLabel: 'AI & Data',
        icon: 'fa-microchip',
        date: '2024',
        description: 'Fundamental AI concepts from Microsoft — covering AI workloads, responsible AI, and Azure AI services.'
    },
    {
        id: 11,
        title: 'Microsoft Generative AI Agents',
        issuer: 'Microsoft',
        category: 'ai',
        categoryLabel: 'AI & Data',
        icon: 'fa-robot',
        date: '2024',
        description: 'Building and orchestrating generative AI agents using Microsoft frameworks and best practices.'
    },
    {
        id: 12,
        title: 'ICDL',
        issuer: 'ICDL',
        category: 'professional',
        categoryLabel: 'Professional',
        icon: 'fa-laptop-file',
        date: '2024',
        description: 'International Computer Driving License — essential digital literacy across productivity and IT skills.'
    },
    {
        id: 13,
        title: 'C# Fundamentals',
        issuer: 'Microsoft / Industry',
        category: 'programming',
        categoryLabel: 'Programming',
        icon: 'fa-code',
        date: '2024',
        description: 'Core C# programming concepts, .NET basics, OOP principles, and building simple applications.'
    },
    {
        id: 14,
        title: 'English Certificate',
        issuer: 'Accredited Institution',
        category: 'professional',
        categoryLabel: 'Professional',
        icon: 'fa-language',
        date: '2024',
        description: 'English language proficiency certificate validating reading, writing, listening, and speaking skills.'
    }
];

/* =========================================================
   2. DOM READY
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initNavigation();
    initActiveNavLink();
    initTypingEffect();
    initScrollReveal();
    initCounters();
    initCertificates();
    initBackToTop();
    initParticles();
    setYear();
    initDownloadCV();
});

/* =========================================================
   3. LOADING SCREEN
   ========================================================= */
function initLoader() {
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hide');
            // Remove from DOM after transition
            setTimeout(() => loader.remove(), 700);
        }, 1800);
    });
}

/* =========================================================
   4. NAVIGATION
   ========================================================= */
function initNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navClose  = document.getElementById('nav-close');
    const navMenu   = document.getElementById('nav-menu');
    const navLinks  = document.querySelectorAll('.nav-link');

    // Open mobile menu
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show');
        navToggle.classList.add('active');
    });

    // Close mobile menu
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show');
        navToggle.classList.remove('active');
    });

    // Close on link click (mobile)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show');
            navToggle.classList.remove('active');
        });
    });

    // Sticky navbar on scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) navbar.classList.add('scrolled');
        else                     navbar.classList.remove('scrolled');
    });
}

/* =========================================================
   5. ACTIVE NAV LINK (ScrollSpy)
   ========================================================= */
function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        },
        { rootMargin: '-40% 0px -55% 0px' }
    );

    sections.forEach(section => observer.observe(section));
}

/* =========================================================
   6. TYPING EFFECT (Hero)
   ========================================================= */
function initTypingEffect() {
    const typedEl = document.getElementById('typed');
    if (!typedEl) return;

    const words = [
        'Computer Science Student',
        'Cybersecurity Enthusiast',
        'AI Explorer',
        'Cloud & DevOps Learner',
        'Lifelong Tech Geek'
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typeSpeed = 80;
    const deleteSpeed = 40;
    const holdDelay = 1800;

    function type() {
        const current = words[wordIndex];

        if (isDeleting) {
            typedEl.textContent = current.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typedEl.textContent = current.substring(0, charIndex + 1);
            charIndex++;
        }

        let delay = isDeleting ? deleteSpeed : typeSpeed;

        if (!isDeleting && charIndex === current.length) {
            delay = holdDelay;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            delay = 300;
        }

        setTimeout(type, delay);
    }

    type();
}

/* =========================================================
   7. SCROLL REVEAL ANIMATIONS
   ========================================================= */
function initScrollReveal() {
    const reveals = document.querySelectorAll('[data-reveal]');

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Stagger the reveal
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, index * 80);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    reveals.forEach(el => observer.observe(el));
}

/* =========================================================
   8. ANIMATED COUNTERS
   ========================================================= */
function initCounters() {
    const counters = document.querySelectorAll('.counter-value');

    const animateCounter = (el) => {
        const target   = parseInt(el.dataset.target, 10);
        const suffix   = el.dataset.suffix || '';
        const duration = 2000;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed   = currentTime - startTime;
            const progress  = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const value  = Math.floor(eased * target);

            el.textContent = value + suffix;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = target + suffix;
            }
        }

        requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.5 }
    );

    counters.forEach(counter => observer.observe(counter));
}

/* =========================================================
   9. CERTIFICATES (Render + Search + Filter + Modal)
   ========================================================= */
function initCertificates() {
    const grid       = document.getElementById('cert-grid');
    const searchInput = document.getElementById('cert-search');
    const filterBtns  = document.querySelectorAll('.filter-btn');
    const emptyMsg    = document.getElementById('cert-empty');
    const modal       = document.getElementById('cert-modal');

    let currentFilter = 'all';
    let currentSearch = '';

    // Render certificates
    function render() {
        const filtered = certificates.filter(cert => {
            const matchesFilter = currentFilter === 'all' || cert.category === currentFilter;
            const matchesSearch  = currentSearch === '' ||
                cert.title.toLowerCase().includes(currentSearch) ||
                cert.issuer.toLowerCase().includes(currentSearch) ||
                cert.categoryLabel.toLowerCase().includes(currentSearch);
            return matchesFilter && matchesSearch;
        });

        grid.innerHTML = '';

        if (filtered.length === 0) {
            emptyMsg.style.display = 'block';
            return;
        }
        emptyMsg.style.display = 'none';

        filtered.forEach((cert, index) => {
            const card = document.createElement('div');
            card.className = 'cert-card';
            card.style.animationDelay = `${index * 40}ms`;
            card.innerHTML = `
                <div class="cert-card-icon">
                    <i class="fas ${cert.icon}"></i>
                </div>
                <h4>${cert.title}</h4>
                <p class="cert-issuer">
                    <i class="fas fa-building"></i> ${cert.issuer}
                </p>
                <div class="cert-footer">
                    <span class="cert-category-badge">${cert.categoryLabel}</span>
                    <span><i class="fas fa-calendar"></i> ${cert.date}</span>
                </div>
            `;

            card.addEventListener('click', () => openModal(cert));
            grid.appendChild(card);
        });
    }

    // Open modal
    function openModal(cert) {
        document.getElementById('modal-icon').innerHTML = `<i class="fas ${cert.icon}"></i>`;
        document.getElementById('modal-category').textContent = cert.categoryLabel;
        document.getElementById('modal-title').textContent    = cert.title;
        document.getElementById('modal-issuer').innerHTML      = `<i class="fas fa-building"></i> ${cert.issuer}`;
        document.getElementById('modal-description').textContent = cert.description;
        document.getElementById('modal-date').textContent     = cert.date;
        document.getElementById('modal-id').textContent       = `AF-${String(cert.id).padStart(3, '0')}`;

        modal.classList.add('show');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    // Close modal
    function closeModal() {
        modal.classList.remove('show');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    // Modal close events
    modal.querySelectorAll('[data-close-modal]').forEach(el => {
        el.addEventListener('click', closeModal);
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) closeModal();
    });

    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            render();
        });
    });

    // Search
    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value.toLowerCase().trim();
        render();
    });

    // Initial render
    render();
}

/* =========================================================
   10. BACK TO TOP BUTTON
   ========================================================= */
function initBackToTop() {
    const btn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) btn.classList.add('show');
        else                      btn.classList.remove('show');
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* =========================================================
   11. PARTICLES BACKGROUND (Canvas)
   ========================================================= */
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    const ctx    = canvas.getContext('2d');

    let particles = [];
    let mouse     = { x: -1000, y: -1000 };
    let animationId;

    // Set canvas size
    function resize() {
        canvas.width  = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Mouse tracking
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    // Particle class
    class Particle {
        constructor() {
            this.x  = Math.random() * canvas.width;
            this.y  = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.radius = Math.random() * 1.5 + 0.5;
            this.color  = Math.random() > 0.7 ? '#ffd700' : '#00d4ff';
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            // Bounce off edges
            if (this.x < 0 || this.x > canvas.width)  this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

            // Mouse repulsion
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 120) {
                const force = (120 - dist) / 120;
                this.x -= (dx / dist) * force * 1.5;
                this.y -= (dy / dist) * force * 1.5;
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.shadowColor = this.color;
            ctx.shadowBlur = 8;
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    }

    // Create particles based on screen size
    function createParticles() {
        const count = Math.min(Math.floor((canvas.width * canvas.height) / 18000), 90);
        particles = [];
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    }
    createParticles();

    // Draw connections between close particles
    function drawConnections() {
        const maxDist = 120;
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx   = particles[i].x - particles[j].x;
                const dy   = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < maxDist) {
                    const opacity = 1 - dist / maxDist;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(0, 212, 255, ${opacity * 0.25})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        drawConnections();
        animationId = requestAnimationFrame(animate);
    }

    // Respect reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // Just render once
        particles.forEach(p => p.draw());
        drawConnections();
    } else {
        animate();
    }

    // Recreate on resize for proper distribution
    window.addEventListener('resize', () => {
        cancelAnimationFrame(animationId);
        createParticles();
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            animate();
        }
    });
}

/* =========================================================
   12. SET FOOTER YEAR
   ========================================================= */
function setYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* =========================================================
   13. DOWNLOAD CV (Demo behavior)
   ========================================================= */
function initDownloadCV() {
    const btn = document.getElementById('download-cv');
    if (!btn) return;

    btn.addEventListener('click', (e) => {
        e.preventDefault();

        // In a real deployment, link to the actual CV file:
        // window.location.href = '/assets/Abdelrahman-Farid-CV.pdf';

        // Demo: generate a simple text CV on the fly
        const cvContent = `
ABDELRAHMAN FARID
Computer Science Student | Cybersecurity & AI Enthusiast
============================================================

CONTACT
-------
WhatsApp: +20 114 932 6328
LinkedIn: linkedin.com/in/abdelrahman-farid
GitHub:   github.com/iabdo41a-bit
Facebook: facebook.com/100071206624489

PROFILE
-------
Computer Science student passionate about Cybersecurity,
Artificial Intelligence, Cloud Computing, and DevOps.
Driven by curiosity and a commitment to continuous learning.

EDUCATION
---------
Bachelor of Computer Science (In Progress)

SKILLS
------
• Frontend: HTML5, CSS3, JavaScript
• Programming: Java, C#
• Cybersecurity: Network Security, Security Fundamentals
• AI & Data: AI, Machine Learning, Data Science, Generative AI
• Cloud & DevOps: AWS, DevOps, Networking

CERTIFICATIONS (14)
-------------------
• Cybersecurity Awareness — HP LIFE
• Data Science & Analytics — HP LIFE
• Effective Presentations — HP LIFE
• Professional Networking — HP LIFE
• AWS Networking Basics
• AWS Getting Started with DevOps
• AWS Introduction to Generative AI
• AWS Job Roles in Cloud
• Machine Learning Fundamentals
• Microsoft AI Concepts
• Microsoft Generative AI Agents
• ICDL
• C# Fundamentals
• English Certificate

PROJECTS
--------
• Personal Portfolio Website
• Furyia Restaurant Website
• Habits App
• Java Learning Projects

============================================================
© ${new Date().getFullYear()} Abdelrahman Farid
`.trim();

        const blob = new Blob([cvContent], { type: 'text/plain;charset=utf-8' });
        const url  = URL.createObjectURL(blob);
        const a    = document.createElement('a');
        a.href     = url;
        a.download = 'Abdelrahman-Farid-CV.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        // Visual feedback
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> Downloaded!';
        setTimeout(() => { btn.innerHTML = originalText; }, 2000);
    });
}

/* =========================================================
   14. CONSOLE EASTER EGG
   ========================================================= */
console.log(
    '%c👋 Hey there, curious mind!',
    'color: #00d4ff; font-size: 18px; font-weight: bold;'
);
console.log(
    '%cLooking at the code? I like that.\nLet\'s connect: WhatsApp +20 114 932 6328',
    'color: #ffd700; font-size: 13px;'
);
console.log(
    '%c— Abdelrahman Farid',
    'color: #b4b4c5; font-style: italic;'
);
