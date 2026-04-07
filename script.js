document.addEventListener('DOMContentLoaded', () => {
    // 1. Particles.js Initialization
    particlesJS('particles-js', {
        particles: {
            number: { value: 70, density: { enable: true, value_area: 800 } },
            color: { value: '#ff007f' },
            shape: { type: 'circle' },
            opacity: { value: 0.3, random: true },
            size: { value: 3, random: true },
            line_linked: { enable: true, distance: 150, color: '#ff007f', opacity: 0.1, width: 1 },
            move: { enable: true, speed: 1.5, direction: 'none', random: true, straight: false, out_mode: 'out', bounce: false }
        },
        interactivity: {
            detect_on: 'canvas',
            events: { onhover: { enable: true, mode: 'bubble' }, onclick: { enable: true, mode: 'push' }, resize: true },
            modes: { bubble: { distance: 200, size: 6, duration: 2, opacity: 0.6, speed: 3 } }
        },
        retina_detect: true
    });


    // 3. Scroll Reveal Animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-scroll]').forEach(el => observer.observe(el));

    // 4. Love Counter (Counts from February 26, 2026)
    const startDate = new Date('2026-02-26T00:00:00');

    function updateCounter() {
        const now = new Date();
        const diff = now - startDate;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        document.getElementById('days').innerText = String(days).padStart(2, '0');
        document.getElementById('hours').innerText = String(hours).padStart(2, '0');
        document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
        document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');
    }

    setInterval(updateCounter, 1000);
    updateCounter();

    // 5. Dynamic Island Music Player Logic
    const audio = document.getElementById('bg-music');
    const dynamicIsland = document.getElementById('dynamic-island');
    const playPauseBtn = document.getElementById('player-play-pause');
    const progressFill = document.getElementById('progress-fill');
    const currentTimeEl = document.getElementById('current-time');
    const totalTimeEl = document.getElementById('total-time');
    let isPlaying = false;

    function formatTime(seconds) {
        const min = Math.floor(seconds / 60);
        const sec = Math.floor(seconds % 60);
        return `${min}:${sec < 10 ? '0' : ''}${sec}`;
    }

    function togglePlay() {
        if (isPlaying) {
            audio.pause();
            playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        } else {
            audio.play().catch(e => console.log("Autoplay blocked"));
            playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        }
        isPlaying = !isPlaying;
    }

    playPauseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePlay();
    });

    audio.addEventListener('timeupdate', () => {
        const percent = (audio.currentTime / audio.duration) * 100;
        progressFill.style.width = percent + '%';
        currentTimeEl.innerText = formatTime(audio.currentTime);
    });

    audio.addEventListener('loadedmetadata', () => {
        totalTimeEl.innerText = formatTime(audio.duration);
    });

    // 10. Login Gate Logic
    window.unlockSite = function() {
        const password = document.getElementById('entry-password').value;
        const gate = document.getElementById('login-gate');
        const error = document.getElementById('login-error');

        if (password === '26022026') {
            gate.classList.add('gate-exit');
            
            // Explicitly start audio
            if (audio) {
                audio.play()
                    .then(() => {
                        isPlaying = true;
                        if (playPauseBtn) playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
                    })
                    .catch(e => {
                        console.log("Audio play failed on entry, waiting for manual click");
                    });
            }
        } else {
            error.style.display = 'block';
            document.getElementById('entry-password').value = '';
        }
    };

    // Enter key for login
    document.getElementById('entry-password')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') unlockSite();
    });


    // 6. Typewriter Effect
    const letterText = "Sevgilim,\n\nSeninle geçen her saniye, kalbimde yeni bir hikayenin başlangıcı oluyor. 8 Mart o eşsiz gece, hayatımın en büyük mucizesine kapı araladı. Bakışların, gülüşün, her halinle dünyamı güzelleştiriyorsun. Bu mektup sadece küçük bir başlangıç, ama sevgim sonsuzluğa kadar sürecek olan büyük bir okyanus gibi. İyi ki varsın, iyi ki biz olduk...\n\nSonsuza kadar seninle...";
    const typewriterElement = document.getElementById('typewriter-text');
    let i = 0;

    function typeWriter() {
        if (i < letterText.length) {
            typewriterElement.innerHTML += letterText.charAt(i) === '\n' ? '<br>' : letterText.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }

    // Start typewriter when section is in view
    const letterSection = document.getElementById('letter');
    const letterObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            typeWriter();
            letterObserver.unobserve(letterSection);
        }
    }, { threshold: 0.5 });

    letterObserver.observe(letterSection);
});

// 7. Password Check Logic
function checkPassword() {
    const input = document.getElementById('password-input').value;
    if (input === '26022026') {
        document.getElementById('lock-container').style.display = 'none';
        document.getElementById('hidden-message').style.display = 'block';
    } else {
        alert('Hatalı şifre... Kalbinin anahtarını hatırla.');
    }
}

// 8. Lightbox Logic
function openLightbox(src) {
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    img.src = src;
    lightbox.classList.add('active');
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
}
