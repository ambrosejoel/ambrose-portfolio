(function () {
  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Hero: skills network that reacts to the pointer
  var canvas = document.getElementById('net');
  var ctx = canvas.getContext('2d');
  var labels = ['JavaScript', 'Node.js', 'AWS', 'Azure', 'Sage 200', 'SQL', 'M-PESA', 'React', 'Power BI'];
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W = 0, H = 0, nodes = [], mouse = { x: -999, y: -999 }, raf = null, visible = true;

  function build() {
    var count = W < 700 ? 24 : 46;
    nodes = [];
    for (var i = 0; i < count; i++) {
      var tagged = i < labels.length && W >= 700;
      var minX = tagged ? W * 0.5 : 0;
      var maxX = tagged ? W - 90 : W;
      nodes.push({
        x: minX + Math.random() * (maxX - minX),
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: tagged ? 4 : 1.4 + Math.random() * 1.4,
        label: tagged ? labels[i] : null,
        minX: minX, maxX: maxX
      });
    }
  }

  function resize() {
    var rect = canvas.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = rect.width; H = rect.height;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    var i, j, a, b, d, t;
    for (i = 0; i < nodes.length; i++) {
      a = nodes[i];
      for (j = i + 1; j < nodes.length; j++) {
        b = nodes[j];
        d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 140) {
          ctx.strokeStyle = 'rgba(70,217,242,' + (0.16 * (1 - d / 140)).toFixed(3) + ')';
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      d = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (d < 170) {
        t = 1 - d / 170;
        ctx.strokeStyle = 'rgba(143,124,255,' + (0.55 * t).toFixed(3) + ')';
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
    }
    for (i = 0; i < nodes.length; i++) {
      a = nodes[i];
      d = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      var near = d < 170;
      ctx.fillStyle = a.label ? (near ? '#46D9F2' : '#8F7CFF') : 'rgba(141,160,191,.7)';
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
      if (a.label) {
        ctx.font = '500 13px "IBM Plex Sans", sans-serif';
        ctx.fillStyle = near ? '#E7EDF9' : '#8DA0BF';
        ctx.fillText(a.label, a.x + 10, a.y + 4);
      }
    }
  }

  function step() {
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      n.x += n.vx; n.y += n.vy;
      if (n.x < n.minX || n.x > n.maxX) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
    }
    draw();
    raf = visible ? requestAnimationFrame(step) : null;
  }

  var hero = canvas.parentElement;
  hero.addEventListener('pointermove', function (e) {
    var r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    if (reduce) draw();
  });
  hero.addEventListener('pointerleave', function () { mouse.x = mouse.y = -999; if (reduce) draw(); });
  window.addEventListener('resize', resize);
  resize();

  if (!reduce) {
    raf = requestAnimationFrame(step);
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(step);
    }).observe(hero);
  }
})();
