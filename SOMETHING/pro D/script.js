// ========================================
// CONFIGURATION - CUSTOMIZE HERE
// ========================================
const BIRTHDAY_DATE = '2026-1-26 00:00:01'; // Format: YYYY-MM-DD HH:MM:SS

// ========================================
// GLOBAL MUSIC MANAGEMENT
// ========================================
function setupMusicContinuity(audioElement) {
    if (!audioElement) return;

    // Load saved time from localStorage
    const savedTime = localStorage.getItem('musicTime');
    if (savedTime) {
        audioElement.currentTime = parseFloat(savedTime);
    }

    // Try to autoplay
    audioElement.play().catch(error => {
        console.log('Audio autoplay blocked:', error);
    });

    // Save current time periodically
    setInterval(() => {
        if (!audioElement.paused) {
            localStorage.setItem('musicTime', audioElement.currentTime);
        }
    }, 1000);

    // Fallback: Resume on user interaction
    document.addEventListener('click', function resumeMusic() {
        if (audioElement && audioElement.paused) {
            audioElement.play();
        }
    }, { once: true });
}

function saveMusicTimeBeforeLeaving(audioElement) {
    if (audioElement) {
        localStorage.setItem('musicTime', audioElement.currentTime);
    }
}

// ========================================
// PAGE 1: ROMANTIC ENVELOPE WITH AUDIO & WARNING
// ========================================
if (document.querySelector('.page-envelope')) {
    const introSequence = document.getElementById('introSequence');
    const mainScene = document.getElementById('mainScene');
    const romanticEnvelope = document.getElementById('romanticEnvelope');
    const warningPopup = document.getElementById('warningPopup');
    const okayBtn = document.getElementById('okayBtn');
    const bgMusic = document.getElementById('bgMusic');
    let audioStarted = false;

    // 1. Click Anywhere to Start + Audio Play
    introSequence.addEventListener('click', function() {
        // Start audio
        if (!audioStarted) {
            setupMusicContinuity(bgMusic);
            audioStarted = true;
        }

        // Fade out intro
        introSequence.style.animation = 'fadeOut 1s ease forwards';
        setTimeout(() => {
            introSequence.style.display = 'none';
            mainScene.classList.remove('hidden');
            mainScene.style.animation = 'fadeIn 1.5s ease forwards';
            createParticles();
        }, 1000);
    });

    // 2. Envelope Click - Show Warning Letter
    romanticEnvelope.addEventListener('click', function() {
        warningPopup.classList.remove('hidden');
    });

    // 3. Okay Button - Redirect to Quiz
    okayBtn.addEventListener('click', function() {
        saveMusicTimeBeforeLeaving(bgMusic);
        window.location.href = 'quiz.html';
    });

    // Particle System
    function createParticles() {
        const canvas = document.getElementById('particleCanvas');
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        const particleCount = window.innerWidth < 768 ? 40 : 60;

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 3 + 1;
                this.speedX = Math.random() * 1 - 0.5;
                this.speedY = Math.random() * 1 - 0.5;
                this.opacity = Math.random() * 0.5 + 0.2;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
                if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
            }

            draw() {
                ctx.fillStyle = `rgba(255, 182, 193, ${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(particle => {
                particle.update();
                particle.draw();
            });
            requestAnimationFrame(animate);
        }

        animate();
    }

    // Resize handler
    window.addEventListener('resize', () => {
        const canvas = document.getElementById('particleCanvas');
        if (canvas) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
    });

    // ========================================
    // FLOATING HEARTS BACKGROUND ANIMATION
    // ========================================
    const heartContainer = document.getElementById('heart-container');
    let maxHearts = 50;
    let heartCount = 0;

    function updateBackgroundByTime() {
        const hour = new Date().getHours();
        const body = document.body;

        if (hour >= 6 && hour < 12) {
            body.style.background = 'linear-gradient(135deg, #ffe6f0, #ffd6e7)';
        } else if (hour >= 12 && hour < 18) {
            body.style.background = 'linear-gradient(135deg, #ffc2d6, #ffb3d1)';
        } else {
            body.style.background = 'linear-gradient(135deg, #ff94c2, #84235b)';
        }
    }

    updateBackgroundByTime();
    setInterval(updateBackgroundByTime, 60000);

    function createFloatingHeart() {
        if (heartCount >= maxHearts) return;

        const heart = document.createElement('div');
        heart.className = 'heart';

        const screenMin = Math.min(window.innerWidth, window.innerHeight);
        const baseSize = screenMin * 0.2;
        const size = Math.random() * baseSize + baseSize * 0.5;

        heart.style.width = size + 'px';
        heart.style.height = (size * 0.9) + 'px';

        const left = Math.random() * (window.innerWidth - size);
        heart.style.left = Math.max(0, left) + 'px';
        heart.style.top = window.innerHeight + 'px';

        const duration = Math.random() * 4 + 8;
        const delay = Math.random() * 2;

        heart.style.animationDuration = duration + 's';
        heart.style.animationDelay = delay + 's';

        heartContainer.appendChild(heart);
        heartCount++;

        setTimeout(() => {
            heart.remove();
            heartCount--;
        }, (duration + delay) * 1000);
    }

    function startHeartAnimation() {
        createFloatingHeart();
        const next = Math.random() * 300 + 200;
        setTimeout(startHeartAnimation, next);
    }

    setTimeout(() => {
        if (document.querySelector('.page-envelope')) {
            startHeartAnimation();
        }
    }, 2000);

    // Cursor trail hearts
    document.addEventListener('mousemove', (e) => {
        if (!document.querySelector('.page-envelope')) return;

        const trailHeart = document.createElement('div');
        trailHeart.className = 'trail-heart';
        trailHeart.style.left = `${e.clientX - 10}px`;
        trailHeart.style.top = `${e.clientY - 10}px`;
        document.body.appendChild(trailHeart);

        setTimeout(() => trailHeart.remove(), 1000);
    });

    window.addEventListener('resize', () => {
        heartContainer.innerHTML = '';
        heartCount = 0;
    });
}

// ========================================
// PAGE 2: ROMANTIC QUIZ WITH 5 QUESTIONS
// ========================================
if (document.querySelector('.page-quiz')) {
    const quizBgMusic = document.getElementById('quizBgMusic');
    
    // Setup music continuity
    setupMusicContinuity(quizBgMusic);

    let currentQuestion = 1;
    let score = 0;
    let answerSelected = false;

    // Romantic Particles Background
    const particleCanvas = document.getElementById('quizParticleCanvas');
    const ctx = particleCanvas.getContext('2d');
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;

    class RomanticParticle {
        constructor() {
            this.x = Math.random() * particleCanvas.width;
            this.y = Math.random() * particleCanvas.height;
            this.size = Math.random() * 4 + 2;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.color = `rgba(255, ${Math.random() * 100 + 100}, ${Math.random() * 100 + 180}, 0.6)`;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > particleCanvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > particleCanvas.height) this.speedY *= -1;
        }

        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    const romanticParticles = [];
    for (let i = 0; i < 80; i++) {
        romanticParticles.push(new RomanticParticle());
    }

    function animateRomanticParticles() {
        ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
        romanticParticles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        requestAnimationFrame(animateRomanticParticles);
    }

    animateRomanticParticles();

    // Quiz Logic
    window.handleAnswer = function(button, questionNum) {
        if (answerSelected) return;
        answerSelected = true;

        const allButtons = button.parentElement.querySelectorAll('.option-romantic');
        const isCorrect = button.dataset.answer === 'correct';

        allButtons.forEach(btn => btn.classList.add('disabled'));

        if (isCorrect) {
            button.classList.add('correct');
            score++;
            createHeartBurst(button);
        } else {
            button.classList.add('wrong');
            const correctBtn = button.parentElement.querySelector('[data-answer="correct"]');
            setTimeout(() => correctBtn.classList.add('correct'), 300);
        }

        const progressFill = document.getElementById('progressFill');
        const percentage = (questionNum / 5) * 100;
        progressFill.style.width = percentage + '%';

        document.querySelectorAll('.heart-dot').forEach((dot, index) => {
            if (index < questionNum) {
                dot.classList.add('active');
            }
        });

        setTimeout(() => {
            if (currentQuestion < 5) {
                moveToNextQuestion();
            } else {
                showResult();
            }
        }, 2000);
    };

    function moveToNextQuestion() {
        const currentCard = document.querySelector(`.question-card-romantic[data-question="${currentQuestion}"]`);
        const nextCard = document.querySelector(`.question-card-romantic[data-question="${currentQuestion + 1}"]`);

        currentCard.style.transform = 'translateX(-100px)';
        currentCard.style.opacity = '0';

        setTimeout(() => {
            currentCard.classList.remove('active');
            nextCard.classList.add('active');
            currentQuestion++;
            answerSelected = false;
            document.getElementById('currentStep').textContent = currentQuestion;
        }, 500);
    }

    function showResult() {
        if (score >= 4) {
            document.getElementById('successModal').classList.remove('hidden');
            triggerConfetti();
        } else {
            document.getElementById('failureModal').classList.remove('hidden');
        }
    }

    function createHeartBurst(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const hearts = ['💕', '💖', '💗', '💝', '❤️'];

        for (let i = 0; i < 15; i++) {
            const heart = document.createElement('div');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.cssText = `
                position: fixed;
                left: ${centerX}px;
                top: ${centerY}px;
                font-size: ${Math.random() * 20 + 15}px;
                pointer-events: none;
                z-index: 10000;
            `;
            document.body.appendChild(heart);

            const angle = (Math.PI * 2 * i) / 15;
            const velocity = 3 + Math.random() * 2;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;

            animateHeart(heart, vx, vy);
        }
    }

    function animateHeart(heart, vx, vy) {
        let x = parseFloat(heart.style.left);
        let y = parseFloat(heart.style.top);
        let opacity = 1;

        function update() {
            x += vx;
            y += vy;
            opacity -= 0.02;

            heart.style.left = x + 'px';
            heart.style.top = y + 'px';
            heart.style.opacity = opacity;

            if (opacity > 0) {
                requestAnimationFrame(update);
            } else {
                heart.remove();
            }
        }
        update();
    }

    function triggerConfetti() {
        const colors = ['#ff6b9d', '#ffd700', '#ff69b4', '#ff1744', '#f50057'];

        for (let i = 0; i < 150; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.cssText = `
                    position: fixed;
                    left: ${Math.random() * 100}%;
                    top: -20px;
                    width: ${Math.random() * 10 + 5}px;
                    height: ${Math.random() * 10 + 5}px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    opacity: 1;
                    z-index: 10001;
                    pointer-events: none;
                    border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                `;
                document.body.appendChild(confetti);

                const duration = Math.random() * 3 + 2;
                const rotation = Math.random() * 720 - 360;

                confetti.animate([
                    { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                    { transform: `translateY(${window.innerHeight + 100}px) rotate(${rotation}deg)`, opacity: 0 }
                ], {
                    duration: duration * 1000,
                    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                });

                setTimeout(() => confetti.remove(), duration * 1000);
            }, i * 15);
        }
    }

    // Modal functions
    window.proceedToLetter = function() {
        saveMusicTimeBeforeLeaving(quizBgMusic);
        window.location.href = 'letter.html';
    };

    window.retryQuiz = function() {
        window.location.reload();
    };

    window.addEventListener('resize', () => {
        particleCanvas.width = window.innerWidth;
        particleCanvas.height = window.innerHeight;
    });
}

// ========================================
// PAGE 3: PREMIUM LOVE LETTER
// ========================================
if (document.querySelector('.page-letter')) {
    const audio = document.getElementById('bgMusic');
    const musicOrb = document.getElementById('musicOrb');
    let musicPlaying = false;

    // Setup music continuity
    setupMusicContinuity(audio);

    // Update music orb state
    setTimeout(() => {
        if (audio && !audio.paused) {
            musicPlaying = true;
            musicOrb.style.background = 'rgba(212,175,55,0.4)';
        }
    }, 500);

    // Music toggle
    window.toggleMusic = function() {
        if (musicPlaying) {
            audio.pause();
            musicOrb.style.background = 'rgba(212,175,55,0.2)';
        } else {
            audio.play();
            musicOrb.style.background = 'rgba(212,175,55,0.4)';
        }
        musicPlaying = !musicPlaying;
    };

    // Rose Petal Animation System
    const petalsContainer = document.getElementById('petalsContainer');

    class RosePetal {
        constructor() {
            this.element = document.createElement('div');
            this.reset();
            petalsContainer.appendChild(this.element);
        }

        reset() {
            this.x = Math.random() * window.innerWidth;
            this.y = -50;
            this.rotation = Math.random() * 360;
            this.rotationSpeed = (Math.random() - 0.5) * 5;
            this.swayAmount = Math.random() * 100 + 50;
            this.swaySpeed = Math.random() * 0.02 + 0.01;
            this.fallSpeed = Math.random() * 1 + 0.5;
            this.size = Math.random() * 20 + 20;
            this.opacity = Math.random() * 0.6 + 0.3;
            this.swayOffset = Math.random() * Math.PI * 2;

            this.element.style.cssText = `
                position: fixed;
                left: ${this.x}px;
                top: ${this.y}px;
                font-size: ${this.size}px;
                opacity: ${this.opacity};
                pointer-events: none;
                z-index: 5;
                transform: rotate(${this.rotation}deg);
            `;
            this.element.textContent = '🌹';
        }

        update() {
            this.y += this.fallSpeed;
            this.rotation += this.rotationSpeed;
            this.swayOffset += this.swaySpeed;

            const swayX = this.x + Math.sin(this.swayOffset) * this.swayAmount;

            this.element.style.transform = `translate(${swayX - this.x}px, 0) rotate(${this.rotation}deg)`;
            this.element.style.top = this.y + 'px';

            if (this.y > window.innerHeight + 50) {
                this.reset();
            }
        }
    }

    const petals = [];
    for (let i = 0; i < 15; i++) {
        petals.push(new RosePetal());
    }

    function animatePetals() {
        petals.forEach(petal => petal.update());
        requestAnimationFrame(animatePetals);
    }

    animatePetals();

    // Smooth scroll reveal
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.para-luxury, .letter-signature-luxury, .next-luxury-btn').forEach(el => {
        observer.observe(el);
    });

    // Next button navigation
    window.goToCountdown = function() {
        saveMusicTimeBeforeLeaving(audio);

        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: #000;
            z-index: 100000;
            animation: fadeIn 0.8s ease forwards;
        `;
        document.body.appendChild(overlay);

        setTimeout(() => {
            window.location.href = 'countdown.html';
        }, 800);
    };
}

// ========================================
// PAGE 4: CINEMA-GRADE COUNTDOWN TIMER
// ========================================
if (document.querySelector('.page-countdown')) {
    const countdownAudio = document.getElementById('bgMusic');
    
    // Setup music continuity
    setupMusicContinuity(countdownAudio);

    // Countdown Timer Logic
    function startCountdown() {
        const countDownDate = new Date(BIRTHDAY_DATE).getTime();

        function updateTimer() {
            const now = new Date().getTime();
            const distance = countDownDate - now;

            if (distance < 0) {
                document.getElementById('days').textContent = '00';
                document.getElementById('hours').textContent = '00';
                document.getElementById('minutes').textContent = '00';
                document.getElementById('seconds').textContent = '00';
                document.querySelector('.countdown-tagline-luxury').textContent = '🎉 Happy Birthday! Today is your special day! 🎉';
                triggerBirthdayCelebration();
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            animateNumber('days', days);
            animateNumber('hours', hours);
            animateNumber('minutes', minutes);
            animateNumber('seconds', seconds);
        }

        function animateNumber(id, value) {
            const element = document.getElementById(id);
            const formattedValue = String(value).padStart(2, '0');

            if (element.textContent !== formattedValue) {
                element.style.transform = 'scale(1.1)';
                element.textContent = formattedValue;
                setTimeout(() => {
                    element.style.transform = 'scale(1)';
                }, 200);
            }
        }

        updateTimer();
        setInterval(updateTimer, 1000);
    }

    startCountdown();

    // Floating Elements Animation
    const floatingContainer = document.getElementById('floatingElements');
    const emojis = ['🎈', '🎉', '🎊', '🎁', '🎂', '✨', '⭐', '💫', '🌟'];

    class FloatingElement {
        constructor() {
            this.element = document.createElement('div');
            this.reset();
            floatingContainer.appendChild(this.element);
        }

        reset() {
            this.x = Math.random() * window.innerWidth;
            this.y = window.innerHeight + 50;
            this.emoji = emojis[Math.floor(Math.random() * emojis.length)];
            this.speed = Math.random() * 2 + 1;
            this.sway = Math.random() * 50 + 25;
            this.swaySpeed = Math.random() * 0.02 + 0.01;
            this.swayOffset = Math.random() * Math.PI * 2;
            this.size = Math.random() * 30 + 25;
            this.rotation = 0;
            this.rotationSpeed = (Math.random() - 0.5) * 3;

            this.element.style.cssText = `
                position: fixed;
                left: ${this.x}px;
                top: ${this.y}px;
                font-size: ${this.size}px;
                pointer-events: none;
                z-index: 10;
            `;
            this.element.textContent = this.emoji;
        }

        update() {
            this.y -= this.speed;
            this.swayOffset += this.swaySpeed;
            this.rotation += this.rotationSpeed;

            const swayX = Math.sin(this.swayOffset) * this.sway;

            this.element.style.transform = `translateX(${swayX}px) rotate(${this.rotation}deg)`;
            this.element.style.top = this.y + 'px';

            if (this.y < -100) {
                this.reset();
            }
        }
    }

    const floatingElements = [];
    for (let i = 0; i < 20; i++) {
        floatingElements.push(new FloatingElement());
    }

    function animateFloatingElements() {
        floatingElements.forEach(el => el.update());
        requestAnimationFrame(animateFloatingElements);
    }

    animateFloatingElements();

    // Sparkles Effect
    const sparklesContainer = document.getElementById('sparklesContainer');

    class Sparkle {
        constructor() {
            this.element = document.createElement('div');
            this.reset();
            sparklesContainer.appendChild(this.element);
        }

        reset() {
            this.x = Math.random() * window.innerWidth;
            this.y = Math.random() * window.innerHeight;
            this.size = Math.random() * 3 + 2;
            this.life = 1;
            this.decay = Math.random() * 0.02 + 0.01;

            this.element.style.cssText = `
                position: fixed;
                left: ${this.x}px;
                top: ${this.y}px;
                width: ${this.size}px;
                height: ${this.size}px;
                background: #fff;
                border-radius: 50%;
                pointer-events: none;
                box-shadow: 0 0 ${this.size * 2}px #ffd700;
                opacity: ${this.life};
            `;
        }

        update() {
            this.life -= this.decay;
            this.element.style.opacity = this.life;

            if (this.life <= 0) {
                this.reset();
            }
        }
    }

    const sparkles = [];
    for (let i = 0; i < 50; i++) {
        sparkles.push(new Sparkle());
    }

    function animateSparkles() {
        sparkles.forEach(sparkle => sparkle.update());
        requestAnimationFrame(animateSparkles);
    }

    animateSparkles();

    // Birthday Celebration Effect
    function triggerBirthdayCelebration() {
        const colors = ['#ff6b9d', '#ffd700', '#00d9ff', '#8b5cf6', '#10b981', '#f59e0b'];

        for (let i = 0; i < 300; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                const size = Math.random() * 15 + 5;

                confetti.style.cssText = `
                    position: fixed;
                    left: ${Math.random() * 100}%;
                    top: -20px;
                    width: ${size}px;
                    height: ${size}px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    opacity: 1;
                    z-index: 10000;
                    pointer-events: none;
                    border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                    box-shadow: 0 0 ${size}px ${colors[Math.floor(Math.random() * colors.length)]};
                `;
                document.body.appendChild(confetti);

                const duration = Math.random() * 4 + 3;
                const rotation = Math.random() * 1440 - 720;
                const drift = (Math.random() - 0.5) * 200;

                confetti.animate([
                    { transform: 'translateY(0) translateX(0) rotate(0deg)', opacity: 1 },
                    { transform: `translateY(${window.innerHeight + 100}px) translateX(${drift}px) rotate(${rotation}deg)`, opacity: 0 }
                ], {
                    duration: duration * 1000,
                    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                });

                setTimeout(() => confetti.remove(), duration * 1000);
            }, i * 10);
        }

        createFirework();
        setInterval(createFirework, 2000);
    }

    function createFirework() {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * (window.innerHeight / 2);
        const colors = ['#ff6b9d', '#ffd700', '#00d9ff', '#8b5cf6'];
        const color = colors[Math.floor(Math.random() * colors.length)];

        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                left: ${x}px;
                top: ${y}px;
                width: 4px;
                height: 4px;
                background: ${color};
                border-radius: 50%;
                pointer-events: none;
                z-index: 10000;
                box-shadow: 0 0 10px ${color};
            `;
            document.body.appendChild(particle);

            const angle = (Math.PI * 2 * i) / 50;
            const velocity = Math.random() * 5 + 3;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;

            animateFireworkParticle(particle, vx, vy);
        }
    }

    function animateFireworkParticle(particle, vx, vy) {
        let x = parseFloat(particle.style.left);
        let y = parseFloat(particle.style.top);
        let opacity = 1;
        let gravity = 0.1;

        function update() {
            vx *= 0.98;
            vy = vy * 0.98 + gravity;
            x += vx;
            y += vy;
            opacity -= 0.015;

            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.opacity = opacity;

            if (opacity > 0) {
                requestAnimationFrame(update);
            } else {
                particle.remove();
            }
        }
        update();
    }

    document.querySelectorAll('.memory-tile').forEach(tile => {
        tile.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
        });

        tile.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ========================================
// GLOBAL UTILITIES
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s ease';
        document.body.style.opacity = '1';
    }, 100);
});

console.log('%c💕 Made with Love 💕', 'color: #ff6b9d; font-size: 24px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);');
console.log('%cThis website was crafted with care for someone special', 'color: #d4af37; font-size: 14px;');
