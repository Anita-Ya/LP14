// Countdown Timer Logic (15 Minutes)
function startCountdown() {
    let duration = 14 * 60 + 59; // 14m 59s
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (!minutesEl || !secondsEl) return;

    const timerInterval = setInterval(() => {
        let minutes = Math.floor(duration / 60);
        let seconds = duration % 60;

        minutesEl.textContent = minutes < 10 ? '0' + minutes : minutes;
        secondsEl.textContent = seconds < 10 ? '0' + seconds : seconds;

        if (--duration < 0) {
            duration = 14 * 60 + 59; // reset loop for urgency
        }
    }, 1000);
}

// Accordion (FAQ) Logic
function initAccordion() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const currentItem = header.parentElement;
            const isOpen = currentItem.classList.contains('active');

            // Close all items
            document.querySelectorAll('.accordion-item').forEach(item => {
                item.classList.remove('active');
            });

            // Toggle current item
            if (!isOpen) {
                currentItem.classList.add('active');
            }
        });
    });
}

// Order Form Validation & Submission Logic
function initOrderForm() {
    const orderForm = document.getElementById('orderForm');
    const successMessage = document.getElementById('successMessage');
    const nameInput = document.getElementById('leadName');
    const phoneInput = document.getElementById('leadPhone');
    const nameError = document.getElementById('nameError');
    const phoneError = document.getElementById('phoneError');

    if (!orderForm) return;

    // 1. Name: Restrict input to letters (English + Hindi/Devanagari) and spaces only
    if (nameInput) {
        nameInput.addEventListener('input', function () {
            // Remove any numbers or symbols in real-time
            this.value = this.value.replace(/[^a-zA-Z\u0900-\u097F\s]/g, '');
            if (nameError) nameError.style.display = 'none';
        });

        nameInput.addEventListener('paste', function (e) {
            e.preventDefault();
            const pasteData = (e.clipboardData || window.clipboardData).getData('text');
            const clean = pasteData.replace(/[^a-zA-Z\u0900-\u097F\s]/g, '');
            this.value = clean;
        });
    }

    // 2. Mobile: Restrict to only 10 digits starting with 6, 7, 8, or 9
    if (phoneInput) {
        phoneInput.addEventListener('input', function () {
            // Strip any non-digits
            let val = this.value.replace(/\D/g, '');

            // First digit MUST be 6, 7, 8, or 9
            if (val.length > 0 && !['6', '7', '8', '9'].includes(val[0])) {
                val = ''; // Discard if not starting with 6, 7, 8, or 9
                if (phoneError) {
                    phoneError.textContent = 'मोबाइल नंबर 6, 7, 8 या 9 से शुरू होना चाहिए।';
                    phoneError.style.display = 'block';
                }
            } else {
                if (phoneError) phoneError.style.display = 'none';
            }

            // Limit to exactly 10 digits
            if (val.length > 10) {
                val = val.slice(0, 10);
            }

            this.value = val;
        });

        phoneInput.addEventListener('paste', function (e) {
            e.preventDefault();
            const pasteData = (e.clipboardData || window.clipboardData).getData('text');
            let val = pasteData.replace(/\D/g, '');
            if (val.length > 0 && ['6', '7', '8', '9'].includes(val[0])) {
                this.value = val.slice(0, 10);
                if (phoneError) phoneError.style.display = 'none';
            }
        });
    }

    // 3. Form Submission Validation
    orderForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const nameVal = nameInput ? nameInput.value.trim() : '';
        const phoneVal = phoneInput ? phoneInput.value.trim() : '';

        // Validate Name (at least 2 letters)
        if (!nameVal || nameVal.length < 2) {
            if (nameError) {
                nameError.textContent = 'कृपया अपना सही नाम दर्ज करें (केवल अक्षर)।';
                nameError.style.display = 'block';
            }
            if (nameInput) nameInput.focus();
            return;
        }

        // Validate Phone (Exactly 10 digits, starts with 6, 7, 8, 9)
        const phoneRegex = /^[6-9]\d{9}$/;
        if (!phoneRegex.test(phoneVal)) {
            if (phoneError) {
                phoneError.textContent = 'कृपया 6 से 9 से शुरू होने वाला 10 अंकों का वैध मोबाइल नंबर दर्ज करें।';
                phoneError.style.display = 'block';
            }
            if (phoneInput) phoneInput.focus();
            return;
        }

        // Disable submit button and show loading
        const submitBtn = orderForm.querySelector('.submit-btn');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'कृपया प्रतीक्षा करें... ⏳';
        }

        // Simulate order submission and redirect to thank you page
        setTimeout(() => {
            window.location.href = 'thankyou.html';
        }, 800);
    });
}

// Smooth scroll to order form for all internal links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId.length > 1) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Staggered Scroll Animation (Ek-ek karke aana)
function initScrollAnimations() {
    // 1. Serpentine List in Section 4
    const serpentineList = document.querySelector('.serpentine-list');
    if (serpentineList) {
        const items = serpentineList.querySelectorAll('.serpentine-item');
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        items.forEach((item, index) => {
                            setTimeout(() => {
                                item.classList.add('visible');
                            }, index * 280); // Stagger delay of 280ms
                        });
                        obs.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.12,
                rootMargin: '0px 0px -40px 0px'
            });

            observer.observe(serpentineList);
        } else {
            items.forEach(item => item.classList.add('visible'));
        }
    }

    // 2. Capsule Flow in Section 5
    const capsuleFlow = document.querySelector('.capsule-grid-flow');
    if (capsuleFlow) {
        const rows = capsuleFlow.querySelectorAll('.capsule-flow-row');
        if ('IntersectionObserver' in window) {
            const capObserver = new IntersectionObserver((entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        rows.forEach((row, index) => {
                            setTimeout(() => {
                                row.classList.add('visible');
                            }, index * 250);
                        });
                        obs.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.12,
                rootMargin: '0px 0px -40px 0px'
            });

            capObserver.observe(capsuleFlow);
        } else {
            rows.forEach(row => row.classList.add('visible'));
        }
    }

    // 3. Treatment Stages in Section 6
    const stagesTimeline = document.querySelector('.stages-timeline');
    if (stagesTimeline) {
        const stageCards = stagesTimeline.querySelectorAll('.stage-card');
        if ('IntersectionObserver' in window) {
            const stageObserver = new IntersectionObserver((entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        stageCards.forEach((card, index) => {
                            setTimeout(() => {
                                card.classList.add('visible');
                            }, index * 280);
                        });
                        obs.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.12,
                rootMargin: '0px 0px -40px 0px'
            });

            stageObserver.observe(stagesTimeline);
        } else {
            stageCards.forEach(card => card.classList.add('visible'));
        }
    }

    // 4. Herbs Grid in Section 7
    const herbsGrid = document.querySelector('.herbs-grid');
    if (herbsGrid) {
        const herbCards = herbsGrid.querySelectorAll('.herb-card');
        if ('IntersectionObserver' in window) {
            const herbObserver = new IntersectionObserver((entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        herbCards.forEach((card, index) => {
                            setTimeout(() => {
                                card.classList.add('visible');
                            }, index * 180);
                        });
                        obs.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.12,
                rootMargin: '0px 0px -40px 0px'
            });

            herbObserver.observe(herbsGrid);
        } else {
            herbCards.forEach(card => card.classList.add('visible'));
        }
    }

    // 5. Trust Points in Section 8
    const trustPointsList = document.querySelector('.trust-points-list');
    if (trustPointsList) {
        const trustItems = trustPointsList.querySelectorAll('.trust-point-item');
        if ('IntersectionObserver' in window) {
            const trustObserver = new IntersectionObserver((entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        trustItems.forEach((item, index) => {
                            setTimeout(() => {
                                item.classList.add('visible');
                            }, index * 200);
                        });
                        obs.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.12,
                rootMargin: '0px 0px -40px 0px'
            });

            trustObserver.observe(trustPointsList);
        } else {
            trustItems.forEach(item => item.classList.add('visible'));
        }
    }

    // 6. Customer Reviews in Section 9
    const reviewsList = document.querySelector('.reviews-list');
    if (reviewsList) {
        const reviewCards = reviewsList.querySelectorAll('.review-card');
        if ('IntersectionObserver' in window) {
            const reviewObserver = new IntersectionObserver((entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        reviewCards.forEach((card, index) => {
                            setTimeout(() => {
                                card.classList.add('visible');
                            }, index * 220);
                        });
                        obs.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -40px 0px'
            });

            reviewObserver.observe(reviewsList);
        } else {
            reviewCards.forEach(card => card.classList.add('visible'));
        }
    }
}

// Policy Modal Logic (Privacy, Terms, Shipping, Cancellation, Legal Disclaimer)
function initPolicyModals() {
    const modalOverlay = document.getElementById('policyModalOverlay');
    const closeBtn = document.getElementById('policyModalClose');
    const policyLinks = document.querySelectorAll('.policy-link');
    const panes = document.querySelectorAll('.policy-modal-pane');
    if (!modalOverlay || !closeBtn || !policyLinks.length) return;

    function openPolicy(policyId) {
        panes.forEach(pane => {
            pane.classList.remove('active');
        });
        const targetPane = document.getElementById(`policy-${policyId}`);
        if (targetPane) {
            targetPane.classList.add('active');
            modalOverlay.classList.add('active');
            modalOverlay.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden'; // prevent background scrolling
            const card = modalOverlay.querySelector('.policy-modal-card');
            if (card) card.scrollTop = 0;
        }
    }

    function closePolicy() {
        modalOverlay.classList.remove('active');
        modalOverlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    policyLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const policy = this.getAttribute('data-policy');
            if (policy) openPolicy(policy);
        });
    });

    closeBtn.addEventListener('click', closePolicy);

    modalOverlay.addEventListener('click', function (e) {
        if (e.target === modalOverlay) {
            closePolicy();
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closePolicy();
        }
    });
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    startCountdown();
    initAccordion();
    initOrderForm();
    initSmoothScroll();
    initScrollAnimations();
    initPolicyModals();
});
