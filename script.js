
document.addEventListener('DOMContentLoaded', () => {

  const html = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('sensorika-theme') || 'light';
  html.setAttribute('data-theme', savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = html.getAttribute('data-theme');
      const next = current === 'light' ? 'dark' : 'light';
      html.setAttribute('data-theme', next);
      localStorage.setItem('sensorika-theme', next);
    });
  }

  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');

  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      burger.classList.toggle('open', isOpen);
      burger.setAttribute('aria-expanded', isOpen);
    });

    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target) && !mobileMenu.contains(e.target)) {
        mobileMenu.classList.remove('open');
        burger.classList.remove('open');
      }
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        burger.classList.remove('open');
      });
    });
  }

  document.querySelectorAll('.has-dropdown').forEach(item => {
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const dropdown = item.querySelector('.dropdown');
        if (dropdown) {
          const isVisible = dropdown.style.opacity === '1';
          dropdown.style.opacity = isVisible ? '0' : '1';
          dropdown.style.pointerEvents = isVisible ? 'none' : 'all';
          dropdown.style.transform = isVisible ? 'translateY(-8px)' : 'translateY(0)';
        }
      }
    });
  });

  const tabBtns = document.querySelectorAll('.tab-btn');
  const menuSections = document.querySelectorAll('.menu-section');

  if (tabBtns.length > 0) {
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const target = btn.dataset.tab;
        menuSections.forEach(sec => {
          sec.style.display = (target === 'all' || sec.id === target) ? 'block' : 'none';
        });
      });
    });
  }

  document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      const original = this.textContent;
      this.textContent = "✓ Qo'shildi!";
      this.style.background = '#4caf50';
      setTimeout(() => {
        this.textContent = original;
        this.style.background = '';
      }, 1400);
    });
  });

  /* ---- CONTACT FORM ---- */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.textContent = '✓ Xabar yuborildi!';
      btn.style.background = '#4caf50';
      contactForm.reset();
      setTimeout(() => {
        btn.textContent = 'Yuborish';
        btn.style.background = '';
      }, 3000);
    });
  }

  /* ---- SMOOTH SCROLL for anchor links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href && href.length > 1) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ---- SCROLL REVEAL ANIMATION ---- */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.cat-card, .product-card, .why-card, .testimonial-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.28s, box-shadow 0.28s';
    observer.observe(el);
  });

});

const AUTH_KEY = 'sensorika_auth';


function getCurrentUser() {
  const data = localStorage.getItem(AUTH_KEY);
  return data ? JSON.parse(data) : null;
}

function isLoggedIn() {
  return getCurrentUser() !== null;
}

function loginUser(user) {
  localStorage.setItem(AUTH_KEY, JSON.stringify({ ...user, isLoggedIn: true }));
  updateAuthUI();
}

function logoutUser() {
  localStorage.removeItem(AUTH_KEY);
  updateAuthUI();
}

function updateAuthUI() {
  const navActions = document.querySelector('.nav-actions');
  if (!navActions) return;
  const user = getCurrentUser();
  if (user) {

    navActions.innerHTML = `
      <span style="margin-right:12px; color:var(--text);">👤 ${user.name || user.phone}</span>
      <button class="btn-ghost" id="logoutBtn">Chiqish</button>
      <button class="theme-toggle" id="themeToggle"> <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-sun-fill"
              viewBox="0 0 16 16">
              <path
                d="M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0m0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13m8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5M3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8m10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0m-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0m9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707M4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708" />
            </svg></button>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
              class="bi bi-moon-stars" viewBox="0 0 16 16">
              <path
                d="M6 .278a.77.77 0 0 1 .08.858 7.2 7.2 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277q.792-.001 1.533-.16a.79.79 0 0 1 .81.316.73.73 0 0 1-.031.893A8.35 8.35 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.75.75 0 0 1 6 .278M4.858 1.311A7.27 7.27 0 0 0 1.025 7.71c0 4.02 3.279 7.276 7.319 7.276a7.32 7.32 0 0 0 5.205-2.162q-.506.063-1.029.063c-4.61 0-8.343-3.714-8.343-8.29 0-1.167.242-2.278.681-3.286" />
              <path
                d="M10.794 3.148a.217.217 0 0 1 .412 0l.387 1.162c.173.518.579.924 1.097 1.097l1.162.387a.217.217 0 0 1 0 .412l-1.162.387a1.73 1.73 0 0 0-1.097 1.097l-.387 1.162a.217.217 0 0 1-.412 0l-.387-1.162A1.73 1.73 0 0 0 9.31 6.593l-1.162-.387a.217.217 0 0 1 0-.412l1.162-.387a1.73 1.73 0 0 0 1.097-1.097zM13.863.099a.145.145 0 0 1 .274 0l.258.774c.115.346.386.617.732.732l.774.258a.145.145 0 0 1 0 .274l-.774.258a1.16 1.16 0 0 0-.732.732l-.258.774a.145.145 0 0 1-.274 0l-.258-.774a1.16 1.16 0 0 0-.732-.732l-.774-.258a.145.145 0 0 1 0-.274l.774-.258c.346-.115.617-.386.732-.732z" />
            </svg>
    `;
    document.getElementById('logoutBtn')?.addEventListener('click', (e) => {
      e.preventDefault();
      logoutUser();
      window.location.reload();
    });
  } else {
    navActions.innerHTML = `
      <a href="login.html" class="btn-ghost">Kirish</a>
      <a href="register.html" class="btn-solid">Ro'yxatdan o'tish</a>
      <button class="theme-toggle" id="themeToggle"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
              class="bi bi-moon-stars" viewBox="0 0 16 16">
              <path
                d="M6 .278a.77.77 0 0 1 .08.858 7.2 7.2 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277q.792-.001 1.533-.16a.79.79 0 0 1 .81.316.73.73 0 0 1-.031.893A8.35 8.35 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.75.75 0 0 1 6 .278M4.858 1.311A7.27 7.27 0 0 0 1.025 7.71c0 4.02 3.279 7.276 7.319 7.276a7.32 7.32 0 0 0 5.205-2.162q-.506.063-1.029.063c-4.61 0-8.343-3.714-8.343-8.29 0-1.167.242-2.278.681-3.286" />
              <path
                d="M10.794 3.148a.217.217 0 0 1 .412 0l.387 1.162c.173.518.579.924 1.097 1.097l1.162.387a.217.217 0 0 1 0 .412l-1.162.387a1.73 1.73 0 0 0-1.097 1.097l-.387 1.162a.217.217 0 0 1-.412 0l-.387-1.162A1.73 1.73 0 0 0 9.31 6.593l-1.162-.387a.217.217 0 0 1 0-.412l1.162-.387a1.73 1.73 0 0 0 1.097-1.097zM13.863.099a.145.145 0 0 1 .274 0l.258.774c.115.346.386.617.732.732l.774.258a.145.145 0 0 1 0 .274l-.774.258a1.16 1.16 0 0 0-.732.732l-.258.774a.145.145 0 0 1-.274 0l-.258-.774a1.16 1.16 0 0 0-.732-.732l-.774-.258a.145.145 0 0 1 0-.274l.774-.258c.346-.115.617-.386.732-.732z" />
            </svg></button>
    `;
  }
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    const html = document.documentElement;
    themeBtn.addEventListener('click', () => {
      const current = html.getAttribute('data-theme');
      const next = current === 'light' ? 'dark' : 'light';
      html.setAttribute('data-theme', next);
      localStorage.setItem('sensorika-theme', next);
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  updateAuthUI();

  const loginForm = document.querySelector('.auth-page form');
  if (loginForm && window.location.pathname.includes('login.html')) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const phoneOrEmail = loginForm.querySelector('input[type="text"]')?.value.trim();
      const password = loginForm.querySelector('input[type="password"]')?.value.trim();
      if (!phoneOrEmail || !password) {
        alert("Iltimos, barcha maydonlarni to'ldiring");
        return;
      }
      loginUser({ name: phoneOrEmail.split('@')[0], phone: phoneOrEmail });
      alert('Xush kelibsiz!');
      window.location.href = 'index.html';
    });
  }

  const registerForm = document.querySelector('.auth-page form');
  if (registerForm && window.location.pathname.includes('register.html')) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = registerForm.querySelector('input[placeholder*="Ism"]')?.value.trim();
      const phone = registerForm.querySelector('input[type="tel"]')?.value.trim();
      const email = registerForm.querySelector('input[type="email"]')?.value.trim();
      const password = registerForm.querySelector('input[type="password"]')?.value.trim();
      if (!name || !phone || !email || !password) {
        alert("Iltimos, barcha maydonlarni to'ldiring");
        return;
      }
      loginUser({ name, phone, email });
      alert("Ro'yxatdan o'tdingiz!");
      window.location.href = 'index.html';
    });
  }

  document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      if (!isLoggedIn()) {
        e.preventDefault();
        e.stopPropagation();
        alert(" Xarid qilish uchun avval ro'yxatdan o'ting yoki tizimga kiring."); h
        if (confirm("Kirish sahifasiga o'tishni xohlaysizmi?")) {
          window.location.href = 'login.html';
        }
        return false;
      }
    });
  });
});