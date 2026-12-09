/* ---------- Automatic slideshow ---------- */
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let current = 0;
function showSlide(n) {
  slides[current].classList.remove('show');
  dots[current].classList.remove('active');
  current = n % slides.length;
  slides[current].classList.add('show');
  dots[current].classList.add('active');
}
let timer = setInterval(() => showSlide(current + 1), 3000);
function go(n) { showSlide((n + slides.length) % slides.length); clearInterval(timer); timer = setInterval(() => showSlide(current + 1), 3000); }
document.querySelector('.arrow.next').addEventListener('click', () => go(current + 1));
document.querySelector('.arrow.prev').addEventListener('click', () => go(current - 1));

/* ---------- Progress bars (animate when visible) ---------- */
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.querySelectorAll('.fill').forEach(fill => {
      const target = +fill.dataset.value;
      const label = fill.closest('.skill').querySelector('b');
      fill.style.width = target + '%';
      let n = 0;
      const timer = setInterval(() => {
        label.textContent = ++n + '%';
        if (n >= target) clearInterval(timer);
      }, 1600 / target);
    });
    skillObserver.unobserve(entry.target);
  });
}, { threshold: 0.4 });
skillObserver.observe(document.getElementById('skills'));

/* ---------- Collapsible FAQ ---------- */
document.querySelectorAll('.collapsible').forEach(btn => {
  btn.addEventListener('click', () => {
    const panel = btn.nextElementSibling;
    const open = btn.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    panel.classList.toggle('open', open);
    panel.style.maxHeight = open ? panel.scrollHeight + 40 + 'px' : null;
  });
});

/* ---------- Login form validation ---------- */
document.getElementById('loginForm').addEventListener('submit', e => {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const pass = document.getElementById('password').value;
  const msg = document.getElementById('formMsg');
  if (!/^\S+@\S+\.\S+$/.test(email)) { msg.textContent = 'Enter a valid email address.'; msg.className = 'error'; return; }
  if (pass.length < 6) { msg.textContent = 'Password must be at least 6 characters.'; msg.className = 'error'; return; }
  msg.textContent = 'Logged in. Welcome!'; msg.className = 'ok';
});

/* ---------- Side nav: highlight current section ---------- */
const links = document.querySelectorAll('.sidenav a');
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { threshold: 0.55 });
document.querySelectorAll('section').forEach(s => navObserver.observe(s));
