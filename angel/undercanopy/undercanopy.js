/* Undercanopy — project page.
   Picks one of the nine videos (robot x ground) and writes the numbers of the tables
   with a decimal comma in Spanish. No dependencies. */
(function () {
    'use strict';

    const root = document.querySelector('.uc');
    if (!root) return;

    // Language follows <html lang>, which the site toggle (i18n.js) sets
    const lang = () => (document.documentElement.lang || 'en').toLowerCase().indexOf('es') === 0 ? 'es' : 'en';

    // One run per cell, as its log reports it: photographs taken, simulated seconds, validity check.
    // `seed` draws the tree and, on orchard ground, the ground too.
    const RUNS = window.UC_RUNS || {};
    const NAMES = {
        en: { hexapod_touch: 'Hexapod', steer_rover: 'Steered rover', rover: 'Skid-steer rover',
              flat: 'flat ground', ridges: 'ridges 15 cm tall', orchard: 'random orchard ground' },
        es: { hexapod_touch: 'Hexápodo', steer_rover: 'Rover direccionable', rover: 'Rover de giro por deslizamiento',
              flat: 'suelo plano', ridges: 'caballones de 15 cm', orchard: 'suelo de huerto aleatorio' },
    };

    const video = document.getElementById('uc-video');
    const caption = document.getElementById('uc-video-caption');
    const buttons = Array.from(root.querySelectorAll('.uc-picker button'));
    let current = null;

    const key = b => b.dataset.robot + '_' + b.dataset.ground;

    function label(b) {
        const run = RUNS[key(b)];
        if (!run) { b.textContent = '—'; b.disabled = true; return; }
        const es = lang() === 'es';
        b.innerHTML = (es ? 'Ver' : 'Play') + '<small>' + run.photos + (es ? ' fotos · ' : ' photos · ') + run.seconds + ' s</small>';
    }

    function describe() {
        if (!current) return;
        const run = RUNS[key(current)], n = NAMES[lang()], es = lang() === 'es';
        const parts = [
            n[current.dataset.robot] + (es ? ' en ' : ' on ') + n[current.dataset.ground] + '.',
            es ? run.photos + ' fotos en ' + run.seconds + ' s simulados, a triple velocidad.'
               : run.photos + ' photographs in ' + run.seconds + ' simulated seconds, at three times the speed.',
            (es ? 'Semilla ' : 'Seed ') + run.seed + '.',
        ];
        if (run.dropped) parts.push(es ? 'No llegó a ' + run.dropped + ' de sus metas.' : 'It did not reach ' + run.dropped + ' of its goals.');
        parts.push(run.valid
            ? (es ? 'Pasa la comprobación de validez.' : 'It passes the validity check.')
            : (es ? 'No pasa la comprobación de validez (' + run.failed + ').' : 'It fails the validity check (' + run.failed + ').'));
        caption.textContent = parts.join(' ');
    }

    function pick(b, play) {
        current = b;
        buttons.forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
        video.poster = 'video/' + key(b) + '.jpg';
        video.src = 'video/' + key(b) + '.mp4';
        describe();
        if (play) video.play().catch(() => {});
    }

    buttons.forEach(b => { label(b); b.addEventListener('click', () => pick(b, true)); });
    const first = buttons.find(b => key(b) === 'steer_rover_orchard' && !b.disabled) || buttons.find(b => !b.disabled);
    if (first && video) pick(first, false);

    // Numbers in the tables are written with a decimal point; Spanish reads them with a comma.
    const cells = Array.from(root.querySelectorAll('.uc-data td, .uc-data tbody th')).filter(c => /\d\.\d/.test(c.textContent) && !c.children.length);
    cells.forEach(c => { c.dataset.en = c.textContent; });
    function localize() {
        const es = lang() === 'es';
        cells.forEach(c => { c.textContent = es ? c.dataset.en.replace(/(\d)\.(\d)/g, '$1,$2') : c.dataset.en; });
        buttons.forEach(label);
        describe();
    }
    localize();
    new MutationObserver(localize).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

    // ── Background: a net of lines that gives way under the pointer ──
    // Drawn only when something changes: on resize, on a theme change, and while the pointer moves.
    const net = document.getElementById('uc-net');
    const ctx = net && net.getContext('2d');
    if (ctx) {
        const STEP = 46, REACH = 190, PUSH = 26;
        const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let w = 0, h = 0, cols = 0, rows = 0, ink = '#fff';
        let px = -9999, py = -9999;      // where the pointer is
        let ex = -9999, ey = -9999;      // where the net thinks it is, easing towards it
        let strength = 0, target = 0, frame = 0;

        function measure() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = window.innerWidth; h = window.innerHeight;
            net.width = Math.round(w * dpr); net.height = Math.round(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            cols = Math.ceil(w / STEP) + 2; rows = Math.ceil(h / STEP) + 2;
            ink = getComputedStyle(root).getPropertyValue('--uc-ink').trim() || '#fff';
            draw();
        }

        // A knot of the net, pushed away from the pointer and less the further it is
        function knot(i, j, out) {
            let x = (i - 1) * STEP, y = (j - 1) * STEP;
            const dx = x - ex, dy = y - ey, d = Math.hypot(dx, dy);
            if (strength > 0.001 && d < REACH && d > 0.01) {
                const f = (1 - d / REACH); const k = strength * PUSH * f * f / d;
                x += dx * k; y += dy * k;
            }
            out[0] = x; out[1] = y;
        }

        function draw() {
            ctx.clearRect(0, 0, w, h);
            ctx.strokeStyle = ink; ctx.lineWidth = 1; ctx.globalAlpha = 0.085;
            const p = [0, 0];
            ctx.beginPath();
            for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
                knot(i, j, p); if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
            }
            for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
                knot(i, j, p); if (j === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
            }
            ctx.stroke();
        }

        function tick() {
            frame = 0;
            ex += (px - ex) * 0.18; ey += (py - ey) * 0.18;
            strength += (target - strength) * 0.12;
            draw();
            const moving = Math.abs(px - ex) + Math.abs(py - ey) > 0.3 || Math.abs(target - strength) > 0.004;
            if (moving) frame = requestAnimationFrame(tick);
        }
        const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };

        if (!still) {
            window.addEventListener('pointermove', e => {
                if (e.pointerType === 'touch') return;
                px = e.clientX; py = e.clientY;
                if (target === 0 && strength < 0.01) { ex = px; ey = py; }
                target = 1; wake();
            }, { passive: true });
            document.documentElement.addEventListener('pointerleave', () => { target = 0; wake(); });
            window.addEventListener('blur', () => { target = 0; wake(); });
        }
        window.addEventListener('resize', measure);
        new MutationObserver(measure).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
        measure();
    }
})();
