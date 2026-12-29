const langBtns = document.querySelectorAll('.lang-btn');
langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const lang = btn.dataset.lang;
        langBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        document.querySelectorAll('.lang-content').forEach(el => {
            el.style.display = el.dataset.lang === lang ? '' : 'none';
        });

        document.querySelectorAll('[data-ru]').forEach(el => {
            el.textContent = el.dataset[lang];
        });
    });
});

const navBtns = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.cv-section');

navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        navBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        sections.forEach(sec => {
            if (filter === 'all' || sec.dataset.section === filter) {
                sec.classList.remove('hidden');
            } else {
                sec.classList.add('hidden');
            }
        });
    });
});
