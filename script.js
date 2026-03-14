const audio = document.getElementById('bg-audio');
const playPauseBtn = document.getElementById('play-pause-btn');
const progressBar = document.querySelector('.progress-bar');
const currentTimeEl = document.querySelector('.current-time');
const totalTimeEl = document.querySelector('.total-time');

function initAudio() {
    audio.volume = 0.5;
    
    playPauseBtn.addEventListener('click', () => {
        if (audio.paused) {
            audio.play();
        } else {
            audio.pause();
        }
    });

    audio.addEventListener('play', () => {
        playPauseBtn.classList.remove('fa-play');
        playPauseBtn.classList.add('fa-pause');
        document.querySelector('.music-player-card').classList.add('playing');
    });

    audio.addEventListener('pause', () => {
        playPauseBtn.classList.remove('fa-pause');
        playPauseBtn.classList.add('fa-play');
        document.querySelector('.music-player-card').classList.remove('playing');
    });

    audio.addEventListener('timeupdate', () => {
        const currentTime = audio.currentTime;
        const duration = audio.duration;
        
        if (duration > 0) {
            const progressPercent = (currentTime / duration) * 100;
            progressBar.style.width = `${progressPercent}%`;
            currentTimeEl.textContent = formatTime(currentTime);
            totalTimeEl.textContent = formatTime(duration);
        }
    });

    // Handle initial duration if already loaded
    audio.addEventListener('loadedmetadata', () => {
        totalTimeEl.textContent = formatTime(audio.duration);
    });
}

function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
}

// Função para criar partículas (neve/poeira)
function createParticles() {
    const container = document.body;
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.animationDuration = (Math.random() * 10 + 5) + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particle.style.opacity = Math.random();
        container.appendChild(particle);
    }
}

// Função para o efeito de digitação (Typewriter)
function initTypewriter() {
    const bioElement = document.querySelector('.bio');
    const text = bioElement.textContent;
    bioElement.textContent = '';
    bioElement.innerHTML = '<span class="typewriter-text"></span><span class="typewriter-cursor"></span>';
    
    const textSpan = bioElement.querySelector('.typewriter-text');
    let i = 0;
    
    function type() {
        if (i < text.length) {
            textSpan.textContent += text.charAt(i);
            i++;
            setTimeout(type, 100);
        }
    }
    
    // Inicia a digitação após o preloader sumir
    setTimeout(type, 2500);
}

// Gerencia o Preloader
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('fade-out');
        initTypewriter();
    }, 2000); // Tempo para mostrar o logo Zn mídia
});

// Título Animado na Aba
function initTitleAnimation() {
    const titles = ["@qzn", "Zn mídia", "Elite Profile", "Online"];
    let index = 0;
    setInterval(() => {
        document.title = titles[index];
        index = (index + 1) % titles.length;
    }, 3000);
}

// Sons de Interface (Web Audio API - Sem arquivos extras)
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playBeep(freq = 440, duration = 0.05, type = 'sine') {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    
    gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
}

// Efeito Matrix no Fundo
function initMatrix() {
    const canvas = document.getElementById('matrix-canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = [];
    
    for (let i = 0; i < columns; i++) drops[i] = 1;
    
    function draw() {
        ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = "#ffffff"; // Sutil em branco para combinar com o tema
        ctx.font = fontSize + "px monospace";
        
        for (let i = 0; i < drops.length; i++) {
            const text = characters.charAt(Math.floor(Math.random() * characters.length));
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    setInterval(draw, 33);
}

// Função para o Rastro do Mouse
function initMouseTrail() {
    const dots = [];
    const numDots = 8;
    
    for (let i = 0; i < numDots; i++) {
        const dot = document.createElement('div');
        dot.className = 'mouse-trail';
        document.body.appendChild(dot);
        dots.push({
            el: dot,
            x: 0,
            y: 0
        });
    }
    
    let mouseX = 0;
    let mouseY = 0;
    
    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animate() {
        let x = mouseX;
        let y = mouseY;
        
        dots.forEach((dot, index) => {
            const nextDot = dots[index + 1] || dots[0];
            dot.x = x;
            dot.y = y;
            dot.el.style.transform = `translate(${x}px, ${y}px) scale(${(numDots - index) / numDots})`;
            dot.el.style.opacity = (numDots - index) / numDots;
            
            x += (nextDot.x - x) * 0.35;
            y += (nextDot.y - y) * 0.35;
        });
        requestAnimationFrame(animate);
    }
    animate();
}

// Menu de Contexto Customizado
function initCustomMenu() {
    const menu = document.getElementById('custom-menu');
    
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        menu.style.display = 'block';
        menu.style.left = e.clientX + 'px';
        menu.style.top = e.clientY + 'px';
    });
    
    document.addEventListener('click', () => {
        menu.style.display = 'none';
    });
}

function copyURL() {
    navigator.clipboard.writeText(window.location.href);
    alert('Link copiado!');
}

// Add glow effect and tilt to cards
document.addEventListener('DOMContentLoaded', () => {
    initAudio();
    createParticles();
    initMouseTrail();
    initCustomMenu();
    initTitleAnimation();
    initMatrix();

    // Adiciona sons aos botões sociais e funcionalidade de copiar (se necessário)
    document.querySelectorAll('.social-wrapper a, #play-pause-btn, .menu-item').forEach(btn => {
        btn.addEventListener('mouseenter', () => playBeep(880, 0.05, 'sine'));
        btn.addEventListener('click', (e) => {
            playBeep(440, 0.1, 'square');
            
            // Se o link for '#', tratamos como copiar para o clipboard (comportamento original)
            if (btn.getAttribute('href') === '#') {
                e.preventDefault();
                const tooltip = btn.parentElement.querySelector('.tooltip');
                const originalText = tooltip.textContent;
                
                // Exemplo de como pegar o que copiar baseado no ID do botão
                let textToCopy = "";
                if (btn.id === 'tiktok-btn') textToCopy = "@qzn";
                if (btn.id === 'instagram-btn') textToCopy = "minizzx9";
                if (btn.id === 'spotify-btn') textToCopy = "qjapa7";
                if (btn.id === 'discord-btn') textToCopy = "9wh4";

                navigator.clipboard.writeText(textToCopy).then(() => {
                    tooltip.textContent = "Copiado!";
                    setTimeout(() => tooltip.textContent = originalText, 2000);
                });
            }
        });
    });
    
    // --- Camada de Proteção Máxima (Extreme Anti-Tamper) ---
    
    // Desabilita o console
    Object.defineProperty(window, 'console', {
        value: Object.freeze({
            log: () => {},
            info: () => {},
            warn: () => {},
            error: () => {},
            debug: () => {},
            dir: () => {},
            table: () => {}
        }),
        writable: false,
        configurable: false
    });

    // Bloqueia clique direito
    document.addEventListener('contextmenu', (e) => e.preventDefault());

    // Bloqueia atalhos de teclado avançados
    document.addEventListener('keydown', (e) => {
        if (
            e.key === 'F12' || 
            e.keyCode === 123 ||
            (e.ctrlKey && e.shiftKey && (e.keyCode === 73 || e.keyCode === 74 || e.keyCode === 67)) || // I, J, C
            (e.ctrlKey && (e.keyCode === 85 || e.keyCode === 83 || e.keyCode === 80 || e.keyCode === 65)) // U, S, P, A
        ) {
            e.preventDefault();
            return false;
        }
    });

    // Bloqueia arrastar qualquer coisa
    document.addEventListener('dragstart', (e) => e.preventDefault());

    // Detecção agressiva de DevTools
    const detectDevTools = () => {
        const threshold = 160;
        const widthThreshold = window.outerWidth - window.innerWidth > threshold;
        const heightThreshold = window.outerHeight - window.innerHeight > threshold;
        
        if (widthThreshold || heightThreshold) {
            // Se o DevTools for detectado pelo redimensionamento, limpa a página
            document.body.innerHTML = "<h1>Proteção Ativada</h1>";
            window.location.reload();
        }
    };
    
    setInterval(detectDevTools, 1000);

    // Trap infinita para debugger
    (function() {
        const block = function() {
            setInterval(function() {
                debugger;
            }, 50);
        };
        try {
            block();
        } catch (err) {}
    })();

    // --- Fim da Proteção ---

    const socialIcons = document.querySelectorAll('.social-icons a i');
    const cards = document.querySelectorAll('.glass-card, .music-player-card');
    const enterOverlay = document.getElementById('enter-overlay');

    enterOverlay.addEventListener('click', () => {
        enterOverlay.classList.add('hidden');
        audio.play().catch(error => {
            console.log("Autoplay prevented:", error);
        });
    });

    // TikTok Copy Logic
    const tiktokBtn = document.getElementById('tiktok-btn');
    const tiktokTooltip = document.getElementById('tiktok-tooltip');
    const tiktokLink = "https://www.tiktok.com/@user97410561678228?_r=1&_t=ZS-94h8f8CGfnI";

    if (tiktokBtn) {
        tiktokBtn.addEventListener('click', (e) => {
            e.preventDefault();
            copyToClipboard(tiktokLink, tiktokTooltip);
        });
    }

    // Instagram Copy Logic
    const instagramBtn = document.getElementById('instagram-btn');
    const instagramTooltip = document.getElementById('instagram-tooltip');
    const instagramLink = "https://www.instagram.com/minizzx9"; // Seu novo link do Instagram

    if (instagramBtn) {
        instagramBtn.addEventListener('click', (e) => {
            e.preventDefault();
            copyToClipboard(instagramLink, instagramTooltip);
        });
    }

    function copyToClipboard(text, tooltip) {
        navigator.clipboard.writeText(text).then(() => {
            const originalText = tooltip.textContent;
            tooltip.textContent = "Copied!";
            tooltip.classList.add('copied');
            
            setTimeout(() => {
                tooltip.textContent = originalText;
                tooltip.classList.remove('copied');
            }, 2000);
        });
    }

    socialIcons.forEach(icon => {
        icon.addEventListener('mouseenter', () => {
            icon.style.textShadow = '0 0 25px var(--glow-color), 0 0 35px var(--glow-color)';
        });
        icon.addEventListener('mouseleave', () => {
            icon.style.textShadow = '0 0 15px var(--glow-color)';
        });
    });

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });
});