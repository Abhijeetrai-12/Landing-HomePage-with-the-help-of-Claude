
  const cursor = document.getElementById('cursor');
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
  });
  document.querySelectorAll('a, button, .card, .service-row').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('big'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('big'));
  });

  

  /* ── Scroll reveal ── */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  /* ── Counter animation ── */
  const counters = document.querySelectorAll('.stat-num[data-target]');
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target);
      let start = 0;
      const duration = 1600;
      const startTime = performance.now();
      const animate = now => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(start + (target - start) * ease);
        if (progress < 1) requestAnimationFrame(animate);
        else el.textContent = target + (target >= 10 ? '+' : '');
      };
      requestAnimationFrame(animate);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  /* ── Light/dark toggle ── */
  document.getElementById('mode-toggle').addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
  });

  /* ── Parallax blobs ── */
  window.addEventListener('mousemove', e => {
    const { clientX: x, clientY: y } = e;
    const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
    const dx = (x - cx) / cx, dy = (y - cy) / cy;
    document.querySelectorAll('.blob').forEach((b, i) => {
      const depth = (i + 1) * 12;
      b.style.transform = `translate(${dx * depth}px, ${dy * depth}px) scale(1)`;
    });
  });

