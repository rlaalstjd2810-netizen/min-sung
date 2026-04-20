// --- Scroll Animations ---
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('section, .card, .timeline-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.8s ease-out';
    observer.observe(el);
});

// Custom styles for reveal class added by JS
const style = document.createElement('style');
style.innerHTML = `
    .reveal {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// --- Smooth Scrolling ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// --- Dynamic Visual Interactions ---
// Logic Gate Animation
const logicViz = document.getElementById('logic-viz');
if (logicViz) {
    logicViz.addEventListener('mouseenter', () => {
        const text = logicViz.querySelector('text');
        if (text) {
            text.textContent = "Processing Signal...";
            text.style.fill = "#fff";
            setTimeout(() => {
                text.textContent = "OUT = (A\u00B7B)'";
                text.style.fill = "#00d2ff";
            }, 1000);
        }
    });
}

// Python Card Typing Effect
const pythonText = document.querySelector('[aria-label="Python Programming"] text');
if (pythonText) {
    const originalText = pythonText.textContent;
    pythonText.parentNode.parentElement.addEventListener('mouseenter', () => {
        pythonText.textContent = "> Analyzing Logs...";
        setTimeout(() => {
            pythonText.textContent = "> Optimization Complete.";
        }, 800);
    });
    pythonText.parentNode.parentElement.addEventListener('mouseleave', () => {
        pythonText.textContent = originalText;
    });
}

// Circuit Waveform Animation (Simulating oscilloscope)
const circuitViz = document.querySelector('#circuit-viz svg path:nth-child(2)');
if (circuitViz) {
    let offset = 0;
    function animateWave() {
        offset += 0.5;
        circuitViz.style.strokeDasharray = "200";
        circuitViz.style.strokeDashoffset = offset;
        requestAnimationFrame(animateWave);
    }
    // animateWave(); // Can enable for more dynamic feel
}

console.log("AMK Portfolio Site Initialized with Antigravity Logic.");
