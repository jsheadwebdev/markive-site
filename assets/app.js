
const toggle = document.querySelector('[data-nav-toggle]');
const nav = document.querySelector('[data-nav]');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.site-nav a').forEach((link) => {
  const linkPage = link.getAttribute('href');
  if (linkPage === currentPage) {
    link.classList.add('is-active');
    link.setAttribute('aria-current', 'page');
  }
});

document.querySelectorAll('[data-accordion-group]').forEach((group) => {
  const details = Array.from(group.querySelectorAll('details'));

  details.forEach((item, index) => {
    if (index === 0) {
      item.open = true;
    } else {
      item.open = false;
    }

    item.addEventListener('toggle', () => {
      if (!item.open) {
        return;
      }

      details.forEach((other) => {
        if (other !== item) {
          other.open = false;
        }
      });
    });
  });
});

const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.14 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}


const countItems = document.querySelectorAll('[data-count-to]');

if (countItems.length > 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const runCounter = (item) => {
    const target = Number(item.getAttribute('data-count-to') ?? '0');
    const duration = 700;
    const started = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - started) / duration, 1);
      const value = Math.round(target * progress);
      item.textContent = String(value);

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  };

  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.45 }
    );

    countItems.forEach((item) => counterObserver.observe(item));
  } else {
    countItems.forEach(runCounter);
  }
}
