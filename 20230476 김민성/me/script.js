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

// --- Free Board Embedded Logic ---
(function() {
    const STORAGE_KEY = 'fb_posts_embedded';
    let posts = [];
    let currentViewingPostId = null;

    const postsContainer = document.getElementById('fb-posts-container');
    const btnWritePost = document.getElementById('fb-btn-write');
    const searchInput = document.getElementById('fb-search');
    const sortSelect = document.getElementById('fb-sort');

    const writeModal = document.getElementById('fb-write-modal');
    const closeWriteModal = document.getElementById('fb-close-write');
    const writeForm = document.getElementById('fb-write-form');

    const viewModal = document.getElementById('fb-view-modal');
    const closeViewModal = document.getElementById('fb-close-view');
    const viewTitle = document.getElementById('fb-view-title');
    const viewAuthor = document.getElementById('fb-view-author');
    const viewDate = document.getElementById('fb-view-date');
    const viewBody = document.getElementById('fb-view-body');
    const btnLike = document.getElementById('fb-btn-like');
    const btnDelete = document.getElementById('fb-btn-delete');
    const viewLikes = document.getElementById('fb-view-likes');
    const toast = document.getElementById('fb-toast');

    function initFB() {
        if(!postsContainer) return;
        loadPosts();
        renderPosts();
        setupEvents();
    }

    function loadPosts() {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            posts = JSON.parse(stored);
        } else {
            posts = []; // Start fully empty instead of mock data
            savePosts();
        }
    }

    function savePosts() { localStorage.setItem(STORAGE_KEY, JSON.stringify(posts)); }
    function genId() { return Math.random().toString(36).substr(2, 9); }
    function formatDt(str) { return new Date(str).toLocaleDateString('ko-KR', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }); }
    function escapeHTML(str) { return str.replace(/[&<>'"]/g, t => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[t] || t)); }

    function renderPosts() {
        if(!postsContainer) return;
        const term = searchInput.value.toLowerCase();
        const sort = sortSelect.value;
        const filtered = posts.filter(p => p.title.toLowerCase().includes(term) || p.content.toLowerCase().includes(term) || p.author.toLowerCase().includes(term));
        
        filtered.sort((a,b) => {
            if(sort === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
            if(sort === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt);
            if(sort === 'popular') return b.likes - a.likes;
            return 0;
        });

        postsContainer.innerHTML = '';
        if (filtered.length === 0) {
            postsContainer.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:3rem; color:var(--text-dim);">게시물이 없습니다.</div>';
            return;
        }

        filtered.forEach(p => {
            const el = document.createElement('div');
            el.className = 'fb-post-card';
            el.innerHTML = `
                <div class="fb-post-card-title">${escapeHTML(p.title)}</div>
                <div class="fb-post-card-preview">${escapeHTML(p.content)}</div>
                <div class="fb-post-card-footer">
                    <span>${escapeHTML(p.author)}</span>
                    <div class="fb-post-card-meta">
                        <span>❤️ ${p.likes}</span>
                        <span>${formatDt(p.createdAt).split(' ')[0]}</span>
                    </div>
                </div>
            `;
            el.addEventListener('click', () => openView(p.id));
            postsContainer.appendChild(el);
        });
    }

    function setupEvents() {
        btnWritePost.addEventListener('click', () => writeModal.classList.add('show'));
        closeWriteModal.addEventListener('click', () => writeModal.classList.remove('show'));
        closeViewModal.addEventListener('click', () => viewModal.classList.remove('show'));
        window.addEventListener('click', e => {
            if(e.target === writeModal) writeModal.classList.remove('show');
            if(e.target === viewModal) viewModal.classList.remove('show');
        });

        writeForm.addEventListener('submit', e => {
            e.preventDefault();
            const t = document.getElementById('fb-post-title').value.trim();
            const a = document.getElementById('fb-post-author').value.trim();
            const c = document.getElementById('fb-post-content').value.trim();
            if(!t || !a || !c) return;
            posts.unshift({ id: genId(), title: t, author: a, content: c, createdAt: new Date().toISOString(), likes: 0 });
            savePosts(); renderPosts(); writeForm.reset(); writeModal.classList.remove('show'); showToast('글이 등록되었습니다!');
        });

        searchInput.addEventListener('input', renderPosts);
        sortSelect.addEventListener('change', renderPosts);

        btnLike.addEventListener('click', () => {
            if(!currentViewingPostId) return;
            const idx = posts.findIndex(p => p.id === currentViewingPostId);
            if(idx !== -1) {
                const liked = JSON.parse(sessionStorage.getItem('fb_liked') || '[]');
                if(liked.includes(currentViewingPostId)) {
                    posts[idx].likes--;
                    liked.splice(liked.indexOf(currentViewingPostId), 1);
                    btnLike.classList.remove('active');
                } else {
                    posts[idx].likes++;
                    liked.push(currentViewingPostId);
                    btnLike.classList.add('active');
                }
                sessionStorage.setItem('fb_liked', JSON.stringify(liked));
                savePosts();
                viewLikes.textContent = posts[idx].likes;
                if(sortSelect.value === 'popular') renderPosts();
                else { renderPosts(); }
            }
        });

        // Delete button
        btnDelete.addEventListener('click', () => {
            if(!currentViewingPostId) return;
            if(confirm('이 게시물을 정말 삭제하시겠습니까?')) {
                posts = posts.filter(p => p.id !== currentViewingPostId);
                savePosts();
                renderPosts();
                viewModal.classList.remove('show');
                showToast('게시물이 삭제되었습니다.');
            }
        });
    }

    function openView(id) {
        const p = posts.find(x => x.id === id);
        if(!p) return;
        currentViewingPostId = id;
        viewTitle.textContent = p.title; viewAuthor.textContent = p.author; viewDate.textContent = formatDt(p.createdAt);
        viewBody.textContent = p.content; viewLikes.textContent = p.likes;
        const liked = JSON.parse(sessionStorage.getItem('fb_liked') || '[]');
        if(liked.includes(id)) btnLike.classList.add('active');
        else btnLike.classList.remove('active');
        viewModal.classList.add('show');
    }

    function showToast(msg) {
        toast.textContent = msg; toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    }

    if(document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initFB);
    } else {
        initFB();
    }
})();
