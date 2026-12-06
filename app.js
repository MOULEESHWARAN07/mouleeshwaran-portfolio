/* ==========================================================================
   Mouleeshwaran B - Interactive Portfolio Controller
   ========================================================================== */

// Centralized GitHub Repository URLs
const REPO_URLS = {
    clause: 'https://github.com/MOULEESHWARAN07/clauseguard',
    plant: 'https://github.com/MOULEESHWARAN07/plant-disease-prediction',
    accident: 'https://github.com/MOULEESHWARAN07/Accident-Detection-and-Alert-System-IoT'
};

// Demo Video URLs (YouTube). Leave youtubeUrl empty ('') to keep the Watch Demo button hidden.
// To enable a demo button, set youtubeUrl to your YouTube link (e.g. 'https://www.youtube.com/watch?v=VIDEO_ID').
const DEMO_VIDEOS = {
    clause: {
        title: 'ClauseGuard — Offline RAG Contract Analysis Demo',
        youtubeUrl: ''
    },
    accident: {
        title: 'Accident Detection & Emergency Alert System Demo',
        youtubeUrl: ''
    }
};

// Optional Screenshot / GIF Carousel Manifest.
// Add image files inside /assets/screens/<project-name>/ and list each entry below
// as { src: 'assets/screens/<project-name>/filename.png', alt: '...', caption: '...' }.
// The carousel stays hidden while the array is empty.
const PROJECT_SCREENS = {
    clause: [],    // Folder: assets/screens/clauseguard/
    plant: [],     // Folder: assets/screens/plant-disease-ai/
    accident: [],  // Folder: assets/screens/accident-detection/
    coding: []     // Folder: assets/screens/coding-achievements/
};

function extractYouTubeEmbedUrl(url) {
    if (!url || typeof url !== 'string' || !url.trim()) return null;
    try {
        const parsed = new URL(url.trim());
        let videoId = '';
        if (parsed.hostname.includes('youtu.be')) {
            videoId = parsed.pathname.slice(1);
        } else if (parsed.searchParams.get('v')) {
            videoId = parsed.searchParams.get('v');
        } else if (parsed.pathname.includes('/embed/')) {
            videoId = parsed.pathname.split('/embed/')[1];
        }
        return videoId ? `https://www.youtube-nocookie.com/embed/${videoId}?rel=0` : null;
    } catch {
        return null;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Sync GitHub repository links on cards with REPO_URLS
    document.querySelectorAll('a[data-repo-key]').forEach(anchor => {
        const key = anchor.getAttribute('data-repo-key');
        if (REPO_URLS[key]) {
            anchor.setAttribute('href', REPO_URLS[key]);
        }
    });

    // Show Watch Demo buttons only when a valid YouTube URL is configured
    document.querySelectorAll('.btn-watch-demo[data-project]').forEach(btn => {
        const key = btn.getAttribute('data-project');
        const hasVideo = Boolean(extractYouTubeEmbedUrl(DEMO_VIDEOS[key]?.youtubeUrl));
        btn.hidden = !hasVideo;
    });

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

    if (mobileToggle && navLinksContainer) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = navLinksContainer.classList.toggle('open');
            mobileToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinksContainer.classList.remove('open');
                mobileToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 3. Visible "View details" / "Flip Back" Buttons + Touch Card Tap Support
    const flashcardWrappers = document.querySelectorAll('.flashcard-wrapper');

    document.querySelectorAll('.btn-view-details').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const wrapper = btn.closest('.flashcard-wrapper');
            if (wrapper) {
                wrapper.classList.toggle('flipped');
            }
        });
    });

    flashcardWrappers.forEach(wrapper => {
        wrapper.addEventListener('click', (e) => {
            if (e.target.closest('a') || e.target.closest('button')) {
                return;
            }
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
                    wrapper.classList.remove('flipped');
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
    const aboutProjectBtns = document.querySelectorAll('.btn-about-project');

    const projectData = {
        clause: {
            badgeIcon: "fa-solid fa-shield-halved",
            badgeText: "Runs Locally · Privacy-First",
            title: "ClauseGuard — AI Contract Analysis Tool",
            subtitle: "Runs fully offline with Ollama + LLaMA 3.2, so sensitive contracts never leave the user's machine.",
            summary: "ClauseGuard is an end-to-end AI-powered legal contract analysis platform designed to accelerate contract review and minimize legal liabilities. It ingests multi-page PDF agreements, parses and tokenizes clause boundaries, and leverages a Retrieval-Augmented Generation (RAG) architecture for interactive document Q&A. Runs fully offline with Ollama + LLaMA 3.2, so sensitive contracts never leave the user's machine, while performing automated delta comparisons between document versions.",
            features: [
                "<strong>Runs Locally · Privacy-First:</strong> Runs fully offline with Ollama + LLaMA 3.2, so sensitive contracts never leave the user's machine.",
                "<strong>Automated Clause Extraction &amp; Risk Scoring:</strong> Parses multi-page PDF contracts and flags risky liability, indemnification, and termination clauses.",
                "<strong>Interactive Semantic Document Q&amp;A:</strong> Employs RAG retrieval to deliver grounded answers with clause context.",
                "<strong>Contract Version Delta Analysis:</strong> Highlights added, removed, or modified clauses across document revisions."
            ],
            techStack: [
                { category: "AI &amp; Models", items: ["Ollama", "LLaMA 3.2 (Local Offline)"] },
                { category: "Architecture &amp; Pipeline", items: ["RAG Architecture", "NLP Pipeline", "PDF Parsing"] },
                { category: "Language", items: ["Python"] }
            ],
            primaryLinkText: "View Code on GitHub",
            primaryLinkUrl: REPO_URLS.clause,
            primaryIcon: "fa-brands fa-github"
        },
        plant: {
            badgeIcon: "fa-solid fa-leaf",
            badgeText: "AI / ML · 88.93% Test Accuracy",
            title: "Plant Disease Prediction (Plant Disease AI)",
            subtitle: "AI-powered image classification system identifying tomato leaf conditions using a CNN.",
            summary: "Plant Disease Prediction (Plant Disease AI) is an AI-powered image classification system built to demonstrate how Machine Learning and Deep Learning apply to agricultural image classification. Using a Convolutional Neural Network (CNN) in TensorFlow/Keras (128×128 RGB input), it classifies uploaded tomato leaf images into 3 classes — Healthy, Early Blight, or Late Blight — and returns the predicted class with a confidence score. Note: Performance may vary with image quality, lighting, leaf orientation, background, and similarity between disease classes.",
            features: [
                "<strong>How It Works:</strong> (1) Upload a clear tomato leaf image → (2) resized to 128×128 and converted to RGB → (3) trained CNN analyzes visual patterns → (4) displays predicted class and confidence score.",
                "<strong>Dataset Split (3,600 Images):</strong> 2,519 training images, 539 validation images, and 542 testing images across 3 classes (Healthy, Early Blight, Late Blight).",
                "<strong>Model Performance:</strong> Achieved <strong>88.93% test accuracy</strong> and best validation accuracy of approximately <strong>92.02%</strong>.",
                "<strong>Important Note:</strong> Performance may vary with image quality, lighting, leaf orientation, background, and similarity between disease classes."
            ],
            techStack: [
                { category: "Deep Learning &amp; Modeling", items: ["TensorFlow", "Keras", "CNN (128×128 RGB)", "Scikit-learn"] },
                { category: "Application &amp; Data", items: ["Python", "Streamlit", "NumPy", "Pillow", "Matplotlib"] }
            ],
            primaryLinkText: "Open Live Streamlit App",
            primaryLinkUrl: "https://plant-disease-prediction-c8kyo62bn2m3sfqzgwdjfu.streamlit.app/",
            primaryIcon: "fa-solid fa-arrow-up-right-from-square",
            secondaryLinkText: "View Code on GitHub",
            secondaryLinkUrl: REPO_URLS.plant,
            secondaryIcon: "fa-brands fa-github"
        },
        accident: {
            badgeIcon: "fa-solid fa-microchip",
            badgeText: "IoT &amp; Embedded Safety Systems",
            title: "Accident Detection &amp; Emergency Alert System",
            subtitle: "Real-time vehicular collision detection with automated GPS-tagged SMS dispatch.",
            summary: "This IoT-based safety system provides real-time detection of vehicular collisions and dispatches emergency alerts without requiring passenger intervention. Using an Arduino Nano and accelerometer to detect sudden impact forces, the system queries a NEO-6M GPS module for coordinates and commands a GSM module to dispatch SMS alerts containing Google Maps links to emergency contacts.",
            features: [
                "<strong>Real-Time Impact Detection:</strong> Built with Arduino Nano and an accelerometer to detect sudden vehicle collision impacts.",
                "<strong>GPS Coordinate Pinpointing:</strong> Integrated NEO-6M GPS module to capture precise vehicle coordinates at impact.",
                "<strong>Automated Emergency SMS:</strong> Integrated GSM module to auto-dispatch SMS alerts with Google Maps coordinates to emergency contacts.",
                "<strong>Manual SOS &amp; False Alarm Override:</strong> Included driver manual push-button SOS and false alarm cancellation toggle."
            ],
            techStack: [
                { category: "Microcontroller", items: ["Arduino Nano"] },
                { category: "Sensors &amp; Modules", items: ["Accelerometer", "GPS (NEO-6M)", "GSM Module"] },
                { category: "Firmware &amp; Tools", items: ["Embedded C / C++", "Arduino IDE"] }
            ],
            primaryLinkText: "View Code on GitHub",
            primaryLinkUrl: REPO_URLS.accident,
            primaryIcon: "fa-brands fa-github"
        },
        coding: {
            badgeIcon: "fa-solid fa-trophy",
            badgeText: "DSA &amp; Hackathon Track Record",
            title: "DSA Mastery &amp; Hackathon Achievements",
            subtitle: "200+ problems solved on LeetCode alongside national hackathon participation.",
            summary: "Consistent problem-solving practice in Data Structures &amp; Algorithms paired with team-based hackathon prototyping. Solved 200+ problems on LeetCode using Python and Java, was a finalist at Yugam 2025 hosted by Kumaraguru College of Technology, Coimbatore, was selected at the college level for Smart India Hackathon (SIH 2025), and participated in the TEXPERIA (2026) national hackathon conducted by SNS Institutions.",
            features: [
                "<strong>200+ Problems Solved on LeetCode:</strong> Practiced Data Structures &amp; Algorithms across Arrays, Strings, Searching, and Sorting.",
                "<strong>Yugam 2025:</strong> Finalist at Yugam 2025 hosted by Kumaraguru College of Technology, Coimbatore.",
                "<strong>Smart India Hackathon (SIH 2025):</strong> Participated and selected at college level for SIH 2025.",
                "<strong>TEXPERIA (2026):</strong> Participated in TEXPERIA (2026) national hackathon conducted by SNS Institutions."
            ],
            techStack: [
                { category: "Languages", items: ["Python", "Java"] },
                { category: "Core DSA Topics", items: ["Arrays &amp; Strings", "Searching &amp; Sorting"] },
                { category: "Platforms &amp; Events", items: ["LeetCode", "Yugam 2025", "SIH 2025", "TEXPERIA 2026"] }
            ],
            primaryLinkText: "Open LeetCode Profile",
            primaryLinkUrl: "https://leetcode.com/u/MOULEESHWARAN_B/",
            primaryIcon: "fa-solid fa-code"
        }
    };

    let currentSlideIndex = 0;

    function renderCarouselHTML(screenshots) {
        // Stay hidden until images are added to PROJECT_SCREENS
        if (!screenshots || screenshots.length === 0) return '';

        const slidesHTML = screenshots.map((shot, idx) => `
            <div class="carousel-slide ${idx === 0 ? 'active' : ''}" data-slide-index="${idx}">
                <img src="${shot.src}" alt="${shot.alt}" loading="lazy">
            </div>
        `).join('');

        const dotsHTML = screenshots.map((_, idx) => `
            <button type="button" class="carousel-dot ${idx === 0 ? 'active' : ''}" data-dot-index="${idx}" aria-label="Go to screenshot ${idx + 1}"></button>
        `).join('');

        return `
            <div class="project-modal-section-title">
                <i class="fa-solid fa-images" aria-hidden="true"></i> Screenshots &amp; Demo Previews
            </div>
            <div class="project-carousel" data-total-slides="${screenshots.length}">
                <div class="carousel-viewport">
                    ${slidesHTML}
                </div>
                <div class="carousel-controls">
                    <button type="button" class="carousel-btn carousel-prev" aria-label="Previous screenshot">
                        <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
                    </button>
                    <div class="carousel-meta">
                        <span class="carousel-caption" id="carouselCaption">${screenshots[0].caption || ''}</span>
                        <div class="carousel-dots">${dotsHTML}</div>
                    </div>
                    <button type="button" class="carousel-btn carousel-next" aria-label="Next screenshot">
                        <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
                    </button>
                </div>
            </div>
        `;
    }

    function bindCarouselEvents(screenshots) {
        if (!screenshots || screenshots.length === 0) return;
        const carousel = modalDynamicBody.querySelector('.project-carousel');
        if (!carousel) return;

        const slides = carousel.querySelectorAll('.carousel-slide');
        const dots = carousel.querySelectorAll('.carousel-dot');
        const captionEl = carousel.querySelector('#carouselCaption');
        const prevBtn = carousel.querySelector('.carousel-prev');
        const nextBtn = carousel.querySelector('.carousel-next');

        function goToSlide(index) {
            currentSlideIndex = (index + screenshots.length) % screenshots.length;
            slides.forEach((s, i) => s.classList.toggle('active', i === currentSlideIndex));
            dots.forEach((d, i) => d.classList.toggle('active', i === currentSlideIndex));
            if (captionEl) {
                captionEl.innerHTML = screenshots[currentSlideIndex].caption || '';
            }
        }

        if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentSlideIndex - 1));
        if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentSlideIndex + 1));
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const idx = Number(dot.getAttribute('data-dot-index'));
                goToSlide(idx);
            });
        });
    }

    function openProjectModal(projectKey) {
        const data = projectData[projectKey];
        if (!data || !modalDynamicBody) return;
        currentSlideIndex = 0;

        const screenshots = PROJECT_SCREENS[projectKey] || [];
        const hasVideoDemo = Boolean(extractYouTubeEmbedUrl(DEMO_VIDEOS[projectKey]?.youtubeUrl));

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
        const carouselHTML = renderCarouselHTML(screenshots);

        let actionsHTML = `
            <a href="${data.primaryLinkUrl}" target="_blank" rel="noopener" class="btn-modal-primary">
                <i class="${data.primaryIcon}" aria-hidden="true"></i> ${data.primaryLinkText}
            </a>
        `;
        if (hasVideoDemo) {
            actionsHTML += `
                <button type="button" class="btn-modal-secondary modal-watch-demo-btn" data-project="${projectKey}">
                    <i class="fa-solid fa-circle-play" aria-hidden="true"></i> Watch Demo
                </button>
            `;
        }
        if (data.secondaryLinkUrl) {
            actionsHTML += `
                <a href="${data.secondaryLinkUrl}" target="_blank" rel="noopener" class="btn-modal-secondary">
                    <i class="${data.secondaryIcon}" aria-hidden="true"></i> ${data.secondaryLinkText}
                </a>
            `;
        }
        actionsHTML += `
            <button type="button" class="btn-modal-secondary modal-close-btn" style="margin-left: auto;">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i> Close
            </button>
        `;

        modalDynamicBody.innerHTML = `
            <div class="project-modal-header">
                <span class="project-modal-badge"><i class="${data.badgeIcon}" aria-hidden="true"></i> ${data.badgeText}</span>
                <h3 class="project-modal-title" id="projectModalTitle">${data.title}</h3>
                <p class="project-modal-subtitle">${data.subtitle}</p>
            </div>

            <div class="project-modal-divider"></div>

            ${carouselHTML}

            <div class="project-modal-section-title">
                <i class="fa-solid fa-file-lines" aria-hidden="true"></i> What This Project Does
            </div>
            <div class="project-modal-summary">
                ${data.summary}
            </div>

            <div class="project-modal-section-title">
                <i class="fa-solid fa-circle-check" aria-hidden="true"></i> Key Details &amp; Outcomes
            </div>
            <ul class="project-modal-features">
                ${featuresHTML}
            </ul>

            <div class="project-modal-section-title">
                <i class="fa-solid fa-layer-group" aria-hidden="true"></i> Complete Tech Stack &amp; Architecture
            </div>
            <div class="project-modal-tech-groups">
                ${techStackHTML}
            </div>

            <div class="project-modal-footer">
                ${actionsHTML}
            </div>
        `;

        bindCarouselEvents(screenshots);

        if (projectModal) {
            projectModal.classList.add('active');
            document.body.style.overflow = 'hidden';

            const innerClose = modalDynamicBody.querySelector('.modal-close-btn');
            if (innerClose) {
                innerClose.addEventListener('click', closeProjectModal);
            }
            const modalDemoBtn = modalDynamicBody.querySelector('.modal-watch-demo-btn');
            if (modalDemoBtn) {
                modalDemoBtn.addEventListener('click', () => {
                    closeProjectModal();
                    openVideoModal(projectKey);
                });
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

    // 6. Reusable Lightweight Video Demo Modal (YouTube Embed)
    const videoModal = document.getElementById('videoModal');
    const videoModalClose = document.getElementById('videoModalClose');
    const videoModalBody = document.getElementById('videoModalBody');

    function openVideoModal(projectKey) {
        const videoConfig = DEMO_VIDEOS[projectKey];
        const embedUrl = extractYouTubeEmbedUrl(videoConfig?.youtubeUrl);
        if (!videoConfig || !embedUrl || !videoModalBody || !videoModal) return;

        videoModalBody.innerHTML = `
            <h3 class="project-modal-title" id="videoModalTitle" style="padding-right: 2.5rem;">${videoConfig.title}</h3>
            <div class="video-wrapper">
                <iframe src="${embedUrl}" title="${videoConfig.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
            </div>
        `;

        videoModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeVideoModal() {
        if (videoModal) {
            videoModal.classList.remove('active');
            document.body.style.overflow = '';
            if (videoModalBody) {
                videoModalBody.innerHTML = '';
            }
        }
    }

    document.querySelectorAll('.btn-watch-demo').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const projectKey = btn.getAttribute('data-project');
            openVideoModal(projectKey);
        });
    });

    if (videoModalClose) {
        videoModalClose.addEventListener('click', closeVideoModal);
    }

    if (videoModal) {
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) {
                closeVideoModal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (projectModal && projectModal.classList.contains('active')) {
                closeProjectModal();
            }
            if (videoModal && videoModal.classList.contains('active')) {
                closeVideoModal();
            }
        }
    });

    // 7. Sparkling Starfield Background Canvas
    const starCanvas = document.getElementById('starfieldCanvas');
    if (starCanvas) {
        const ctx = starCanvas.getContext('2d');
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let width = 0;
        let height = 0;
        let stars = [];

        function createStars() {
            const count = Math.min(95, Math.max(45, Math.floor((width * height) / 18000)));
            stars = Array.from({ length: count }, () => {
                const isAccent = Math.random() < 0.14;
                const isSparkle = Math.random() < 0.22;
                return {
                    x: Math.random() * width,
                    y: Math.random() * height,
                    radius: isSparkle ? Math.random() * 1.1 + 1.0 : Math.random() * 1.0 + 0.4,
                    baseAlpha: Math.random() * 0.4 + 0.18,
                    twinkleAmp: Math.random() * 0.35 + 0.15,
                    speed: Math.random() * 0.0022 + 0.0008,
                    phase: Math.random() * Math.PI * 2,
                    color: isAccent ? '255, 130, 82' : '226, 232, 240',
                    isSparkle
                };
            });
        }

        function resizeCanvas() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            starCanvas.width = Math.floor(width * dpr);
            starCanvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            createStars();
        }

        function drawStars(time) {
            ctx.clearRect(0, 0, width, height);
            for (let i = 0; i < stars.length; i++) {
                const s = stars[i];
                const wave = prefersReducedMotion ? 0 : Math.sin(time * s.speed + s.phase);
                const alpha = Math.min(0.95, Math.max(0.08, s.baseAlpha + wave * s.twinkleAmp));

                ctx.beginPath();
                ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${s.color}, ${alpha.toFixed(3)})`;
                ctx.fill();

                if (s.isSparkle && alpha > 0.42) {
                    const arm = s.radius * 3.2;
                    ctx.strokeStyle = `rgba(${s.color}, ${(alpha * 0.65).toFixed(3)})`;
                    ctx.lineWidth = 0.7;
                    ctx.beginPath();
                    ctx.moveTo(s.x - arm, s.y);
                    ctx.lineTo(s.x + arm, s.y);
                    ctx.moveTo(s.x, s.y - arm);
                    ctx.lineTo(s.x, s.y + arm);
                    ctx.stroke();
                }
            }
            if (!prefersReducedMotion) {
                requestAnimationFrame(drawStars);
            }
        }

        resizeCanvas();
        if (prefersReducedMotion) {
            drawStars(0);
        } else {
            requestAnimationFrame(drawStars);
        }

        let resizeTimer = null;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                resizeCanvas();
                if (prefersReducedMotion) drawStars(0);
            }, 150);
        });
    }
});
