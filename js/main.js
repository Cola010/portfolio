document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. ハンバーガーメニュー制御 ---
    const menuBtn = document.getElementById('menu-btn');
    const menu = document.getElementById('mobile-menu');

    if (menuBtn && menu) {
        menuBtn.addEventListener('click', () => {
            const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
            menuBtn.setAttribute('aria-expanded', !isExpanded);
            menuBtn.setAttribute('aria-label', isExpanded ? 'メニューを開く' : 'メニューを閉じる');
            menu.classList.toggle('open');
        });

        // メニュー内リンクをクリックしたら閉じる
        menu.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                menu.classList.remove('open');
                menuBtn.setAttribute('aria-expanded', 'false');
                menuBtn.setAttribute('aria-label', 'メニューを開く');
            });
        });
    }

    // --- 2. ヘッダーのスクロール影 & トップへ戻るボタン ---
    const header = document.getElementById('header');
    const topBtn = document.getElementById('top-btn');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        // ヘッダーの影
        if (header) {
            header.classList.toggle('shadow', scrollY > 10);
        }

        // トップへ戻るボタンの表示/非表示
        if (topBtn) {
            topBtn.classList.toggle('show', scrollY > 500);
        }
    });

    // トップへ戻るボタンのクリック動作
    if (topBtn) {
        topBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // --- 3. スクロールアニメーション (フェードイン) ---
    const fadeElements = document.querySelectorAll('.fade-in');
    if (fadeElements.length > 0) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('active');
                }
            });
        }, { threshold: 0.1 });

        fadeElements.forEach(el => observer.observe(el));
    }
});