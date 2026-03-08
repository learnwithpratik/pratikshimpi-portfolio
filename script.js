// Sidebar dot navigation
  function scrollTo(id, el) {
    document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
    document.querySelectorAll('.nav-dot').forEach(d => d.classList.remove('active'));
    el.classList.add('active');
  }

  // Update active dot on scroll
  const sections = ['#hero','#about','#projects','#skills','#contact'];
  const dots = document.querySelectorAll('.nav-dot');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const idx = sections.indexOf('#' + entry.target.id);
        if (idx > -1) {
          dots.forEach(d => d.classList.remove('active'));
          dots[idx]?.classList.add('active');
        }
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(s => {
    const el = document.querySelector(s);
    if (el) observer.observe(el);
  });

  // Minimal KITT LED bounce
  const leds = document.querySelectorAll('.kitt-led');
  let pos = 2, dir = 1;

  setInterval(() => {
    leds.forEach((l, i) => {
      l.classList.toggle('on', Math.abs(i - pos) <= 1);
    });
    pos += dir;
    if (pos >= leds.length - 2) dir = -1;
    if (pos <= 1) dir = 1;
  }, 120);