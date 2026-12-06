// Mobile menu toggle
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
})();

// Contact form (Web3Forms): send in the background and show the result in place
(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = form.querySelector('.form-status');
  const button = form.querySelector('button[type="submit"]');
  const say = (text, kind) => { status.textContent = text; status.className = 'form-status ' + (kind || ''); };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.access_key.value.startsWith('YOUR-')) {
      say('The form is not active yet. Please email ecoaire-leibniz [at] googlegroups.com instead.', 'error');
      return;
    }
    const data = Object.fromEntries(new FormData(form));
    data.subject = '[EcoAIRE website] ' + data.subject;
    button.disabled = true;
    say('Sending…');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data)
      });
      const json = await res.json();
      if (json.success) {
        form.reset();
        say('Thank you! Your message has been sent. We will get back to you soon.', 'ok');
      } else {
        say('Sorry, the message could not be sent (' + (json.message || res.status) + '). Please email ecoaire-leibniz [at] googlegroups.com instead.', 'error');
      }
    } catch (err) {
      say('Sorry, the message could not be sent. Please email ecoaire-leibniz [at] googlegroups.com instead.', 'error');
    } finally {
      button.disabled = false;
    }
  });
})();

// Reveal cards as they scroll into view, and let the hover glow follow the pointer
(function () {
  const items = document.querySelectorAll('.reveal');
  if (items.length && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el) => io.observe(el));
  }
  document.querySelectorAll('.tool').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
})();

// Copy buttons (install commands on Resources, color swatches on Brand assets)
document.querySelectorAll('[data-copy]').forEach((btn) => {
  const isSwatch = btn.classList.contains('swatch');
  btn.addEventListener('click', async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(btn.dataset.copy); } catch (e) { ok = false; }
    if (!isSwatch) {
      if (ok) {
        btn.textContent = 'Copied';
      } else {
        // clipboard blocked: select the command so it can be copied by hand
        const code = btn.parentElement.querySelector('code');
        const range = document.createRange(); range.selectNodeContents(code);
        const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
        btn.textContent = 'Selected';
      }
    }
    btn.classList.add('done');
    setTimeout(() => { if (!isSwatch) btn.textContent = 'Copy'; btn.classList.remove('done'); }, 1800);
  });
});
