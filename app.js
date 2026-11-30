/* ==========================================================================
   Mouleeshwaran B - Interactive Portfolio Controller
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Sticky & Scroll Background
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinksContainer = document.querySelector('.nav-links');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            if (navLinksContainer.style.display === 'flex') {
                navLinksContainer.style.display = 'none';
            } else {
                navLinksContainer.style.display = 'flex';
                navLinksContainer.style.flexDirection = 'column';
                navLinksContainer.style.position = 'absolute';
                navLinksContainer.style.top = '100%';
                navLinksContainer.style.left = '0';
                navLinksContainer.style.right = '0';
                navLinksContainer.style.background = 'rgba(7, 8, 12, 0.95)';
                navLinksContainer.style.padding = '1.5rem';
                navLinksContainer.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
            }
        });
    }

    // 3. Touch Screen / Mobile Click Support for 3D Flashcards
    const flashcardWrappers = document.querySelectorAll('.flashcard-wrapper');
    flashcardWrappers.forEach(wrapper => {
        wrapper.addEventListener('click', (e) => {
            // Prevent flip if clicking a direct link or button inside card
            if (e.target.closest('a') || e.target.closest('button')) {
                return;
            }
            // Toggle flipped state for mobile/touch users
            wrapper.classList.toggle('flipped');
        });
    });

    // 4. Project Category Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            flashcardWrappers.forEach(wrapper => {
                const category = wrapper.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    wrapper.style.display = 'block';
                    setTimeout(() => {
                        wrapper.style.opacity = '1';
                        wrapper.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    wrapper.style.opacity = '0';
                    wrapper.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        wrapper.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // 5. About Project Details Modal Controller
    const projectModal = document.getElementById('projectModal');
    const modalClose = document.getElementById('modalClose');
    const modalDynamicBody = document.getElementById('modalDynamicBody');
    const aboutProjectBtns = document.querySelectorAll('.btn-about-project, .btn-demo-sim');

    const projectData = {
        clause: {
            badgeIcon: "fa-solid fa-robot",
            badgeText: "Full-Stack AI & RAG Pipeline",
            title: "ClauseGuard — AI Contract Analysis Tool",
            subtitle: "Automated legal clause extraction, risk assessment, and document comparison powered by local offline LLMs.",
            summary: "ClauseGuard is an end-to-end AI-powered legal contract analysis platform designed to accelerate contract review and minimize legal liabilities. It ingests complex multi-page PDF agreements, parses and tokenizes clause boundaries, and leverages a Retrieval-Augmented Generation (RAG) architecture with vector embeddings to allow users to interactively query contracts. Additionally, it performs automated delta comparisons between document versions to detect liability risks, uncapped indemnity clauses, and unfavorable alterations without requiring any external cloud API.",
            features: [
                "<strong>Automated Clause Extraction & Risk Scoring:</strong> Automatically parses long PDF contracts and scores clauses based on liability, indemnification, and termination risks.",
                "<strong>100% Offline & Private LLM Inference:</strong> Runs on a local Ollama server running LLaMA 3.2, ensuring confidential legal contracts never leave the user's infrastructure.",
                "<strong>Interactive Semantic Document Q&A:</strong> Employs semantic vector retrieval to provide precise answers and citations to natural language questions.",
                "<strong>Contract Version Delta Analysis:</strong> Pinpoints added, removed, or modified clauses across contract iterations."
            ],
            techStack: [
                { category: "AI & Models", items: ["Ollama", "LLaMA 3.2 (Local Offline)", "Sentence Transformers"] },
                { category: "Architecture & Data", items: ["RAG Architecture", "Vector Embeddings", "ChromaDB / Vector Store"] },
                { category: "Backend & Processing", items: ["Python", "PyPDF / PDFPlumber", "NLP Pipeline", "FastAPI / Flask"] }
            ],
            primaryLinkText: "View Code on GitHub",
            primaryLinkUrl: "https://github.com/MOULEESHWARAN07",
            primaryIcon: "fa-brands fa-github"
        },
        accident: {
            badgeIcon: "fa-solid fa-microchip",
            badgeText: "IoT & Embedded Safety Systems",
            title: "Accident Detection & Emergency Alert System",
            subtitle: "Real-time vehicular collision detection with automated GPS-tagged SMS dispatch.",
            summary: "This IoT-based safety system provides instantaneous detection of vehicular accidents and dispatches critical emergency telemetry without requiring passenger intervention. An MPU-6050 accelerometer and gyroscope constantly track vehicle acceleration and tilt angles on a 3-axis plane. Upon detecting impact force exceeding safety thresholds (e.g., >4.0G collision or rollover), the system queries the NEO-6M GPS module for live geographic coordinates, packages the location into a Google Maps URL, and commands the SIM800L GSM module to send an immediate SMS alert to predefined emergency contacts and rescue teams.",
            features: [
                "<strong>High-Precision Collision & Rollover Detection:</strong> Continuously samples 3-axis acceleration and gyroscope data to detect severe impacts within milliseconds.",
                "<strong>Instantaneous GPS Pinpointing:</strong> Integrates the NEO-6M GPS module to lock 12+ satellites and capture precise real-time latitude & longitude.",
                "<strong>Automated Cellular SMS Dispatch:</strong> Uses SIM800L GSM module with UART AT commands to send automated emergency SMS with live Google Maps links.",
                "<strong>Driver SOS & False Alarm Override:</strong> Includes a manual emergency push-button and a 15-second grace countdown with buzzer to cancel alerts in minor bumps."
            ],
            techStack: [
                { category: "Microcontroller", items: ["Arduino Nano", "ATmega328P"] },
                { category: "Sensors & Modules", items: ["MPU-6050 (Accelerometer / Gyro)", "NEO-6M GPS Module", "SIM800L GSM Module", "Active Buzzer"] },
                { category: "Communication & Protocols", items: ["Embedded C / C++", "I2C Protocol", "UART / Serial AT Commands", "Arduino IDE"] }
            ],
            primaryLinkText: "View Code on GitHub",
            primaryLinkUrl: "https://github.com/MOULEESHWARAN07",
            primaryIcon: "fa-brands fa-github"
        },
        coding: {
            badgeIcon: "fa-solid fa-trophy",
            badgeText: "DSA & Hackathon Track Record",
            title: "DSA Mastery, LeetCode Streaks & Hackathon Wins",
            subtitle: "150+ solved algorithm challenges and national-level hackathon achievements.",
            summary: "A rigorous track record in Data Structures & Algorithms, competitive coding, and rapid team hackathon prototyping. Solved over 150+ DSA problems across LeetCode and GeeksforGeeks with a focus on optimal time and space complexity in Python and Java. Selected at the college level for the Smart India Hackathon (SIH 2025) and participated in the TEXPERIA 2026 national-level hackathon at SNS Institutions, demonstrating strong problem-solving, rapid prototyping, and architectural execution under tight constraints.",
            features: [
                "<strong>150+ DSA Problems Solved:</strong> Proven competency in Arrays, Strings, Two Pointers, Sliding Window, Searching, Sorting, Hashing, Recursion, and Binary Trees.",
                "<strong>Smart India Hackathon (SIH 2025):</strong> Selected at the college level to represent the institution in national hackathon problem statements.",
                "<strong>TEXPERIA 2026:</strong> Participated in national-level technical hackathon at SNS Institutions building practical tech solutions.",
                "<strong>Clean Code & Algorithmic Optimization:</strong> Focus on writing modular, readable code targeting O(n) and O(n log n) runtime performance."
            ],
            techStack: [
                { category: "Programming Languages", items: ["Python", "Java", "C++"] },
                { category: "Core Problem Domains", items: ["Arrays & Strings", "Binary Search", "Two Pointers", "Hashing", "Sorting Algorithms", "Recursion & Trees"] },
                { category: "Platforms & Recognition", items: ["LeetCode", "GeeksforGeeks", "Smart India Hackathon (SIH)", "TEXPERIA (SNS)"] }
            ],
            primaryLinkText: "Open LeetCode Profile",
            primaryLinkUrl: "https://leetcode.com/u/MOULEESHWARAN_B/",
            primaryIcon: "fa-solid fa-code",
            secondaryLinkText: "View GitHub Profile",
            secondaryLinkUrl: "https://github.com/MOULEESHWARAN07",
            secondaryIcon: "fa-brands fa-github"
        }
    };

    function openProjectModal(projectKey) {
        const data = projectData[projectKey];
        if (!data || !modalDynamicBody) return;

        let techStackHTML = '';
        data.techStack.forEach(group => {
            const pillsHTML = group.items.map(item => `<span class="project-tech-pill">${item}</span>`).join('');
            techStackHTML += `
                <div class="project-tech-group">
                    <span class="project-tech-group-label">${group.category}</span>
                    <div class="project-tech-pills">
                        ${pillsHTML}
                    </div>
                </div>
            `;
        });

        const featuresHTML = data.features.map(feat => `<li>${feat}</li>`).join('');

        let actionsHTML = `
            <a href="${data.primaryLinkUrl}" target="_blank" rel="noopener" class="btn-modal-primary">
                <i class="${data.primaryIcon}"></i> ${data.primaryLinkText}
            </a>
        `;
        if (data.secondaryLinkUrl) {
            actionsHTML += `
                <a href="${data.secondaryLinkUrl}" target="_blank" rel="noopener" class="btn-modal-secondary">
                    <i class="${data.secondaryIcon}"></i> ${data.secondaryLinkText}
                </a>
            `;
        }
        actionsHTML += `
            <button type="button" class="btn-modal-secondary modal-close-btn" style="margin-left: auto;">
                <i class="fa-solid fa-xmark"></i> Close
            </button>
        `;

        modalDynamicBody.innerHTML = `
            <div class="project-modal-header">
                <span class="project-modal-badge"><i class="${data.badgeIcon}"></i> ${data.badgeText}</span>
                <h3 class="project-modal-title">${data.title}</h3>
                <p class="project-modal-subtitle">${data.subtitle}</p>
            </div>

            <div class="project-modal-divider"></div>

            <div class="project-modal-section-title">
                <i class="fa-solid fa-file-lines"></i> What This Project Does
            </div>
            <div class="project-modal-summary">
                ${data.summary}
            </div>

            <div class="project-modal-section-title">
                <i class="fa-solid fa-circle-check"></i> Key Capabilities & Outcomes
            </div>
            <ul class="project-modal-features">
                ${featuresHTML}
            </ul>

            <div class="project-modal-section-title">
                <i class="fa-solid fa-layer-group"></i> Complete Tech Stack & Architecture
            </div>
            <div class="project-modal-tech-groups">
                ${techStackHTML}
            </div>

            <div class="project-modal-footer">
                ${actionsHTML}
            </div>
        `;

        if (projectModal) {
            projectModal.classList.add('active');
            document.body.style.overflow = 'hidden';

            const innerClose = modalDynamicBody.querySelector('.modal-close-btn');
            if (innerClose) {
                innerClose.addEventListener('click', closeProjectModal);
            }
        }
    }

    function closeProjectModal() {
        if (projectModal) {
            projectModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    aboutProjectBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const projectType = btn.getAttribute('data-project');
            openProjectModal(projectType);
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', closeProjectModal);
    }

    if (projectModal) {
        projectModal.addEventListener('click', (e) => {
            if (e.target === projectModal) {
                closeProjectModal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && projectModal && projectModal.classList.contains('active')) {
            closeProjectModal();
        }
    });

    // ==========================================================================
    // 6. Custom Glowing Asteroid Cursor & Particle Trail Controller
    // ==========================================================================
    const cursor = document.getElementById('asteroidCursor');
    const follower = document.getElementById('asteroidFollower');
    const particleContainer = document.getElementById('asteroidParticleContainer');

    if (cursor && follower) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let followerX = mouseX;
        let followerY = mouseY;
        let lastParticleTime = 0;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            // Update primary cursor position instantly
            cursor.style.left = `${mouseX}px`;
            cursor.style.top = `${mouseY}px`;

            // Spawn asteroid tail particles (throttled ~30ms)
            const now = Date.now();
            if (now - lastParticleTime > 30) {
                spawnAsteroidParticle(mouseX, mouseY);
                lastParticleTime = now;
            }
        });

        // Smooth Physics Lerp for Follower Aura
        function animateFollower() {
            followerX += (mouseX - followerX) * 0.15;
            followerY += (mouseY - followerY) * 0.15;

            follower.style.left = `${followerX}px`;
            follower.style.top = `${followerY}px`;

            requestAnimationFrame(animateFollower);
        }
        animateFollower();

        function spawnAsteroidParticle(x, y) {
            if (!particleContainer) return;
            const particle = document.createElement('div');
            particle.className = 'asteroid-particle';
            
            // Random size variation between 4px and 10px
            const size = Math.random() * 6 + 4;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;

            // Slight offset calculation
            const offsetX = (Math.random() - 0.5) * 12;
            const offsetY = (Math.random() - 0.5) * 12;
            particle.style.left = `${x + offsetX}px`;
            particle.style.top = `${y + offsetY}px`;

            particleContainer.appendChild(particle);

            setTimeout(() => {
                particle.remove();
            }, 500);
        }

        // Expand Asteroid Glow when cursor is placed over responsive/interactive elements
        const interactiveSelector = 'a, button, .flashcard-wrapper, .tool-logo-card, .skill-pill, .about-card, .cert-card, .hero-badge-item';
        
        document.body.addEventListener('mouseover', (e) => {
            if (e.target.closest(interactiveSelector)) {
                cursor.classList.add('active-hover');
                follower.classList.add('active-hover');
            }
        });

        document.body.addEventListener('mouseout', (e) => {
            if (e.target.closest(interactiveSelector)) {
                cursor.classList.remove('active-hover');
                follower.classList.remove('active-hover');
            }
        });
    }
});

