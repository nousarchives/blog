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
})();
