const A = 'assets/';
const imgs = {
    tierraViva: 'tierraViva.jpeg',
    guardian: 'infografia1.webp',
    tierra: 'tierraVos.jpeg',
    nahua: '1.webp',
    mujer: 'image(20261211-173106).webp',
    ambiente: 'image(20261211-173313).webp',
    ecogeneracion: 'ecogeneracion.jpeg',
    inclusion: 'accesibilidad.jpeg',
    migratoria: 'migratoria.jpeg',
    protocolo1: 'protocolo.jpeg',
    protocolo2: 'protocolo2.jpeg',
    plantillas1: 'plantillas1.jpeg',
    plantillas2: 'plantillas2.jpeg',
    repositorio: 'repositorio1.png',
    repositorio2: 'repositorio2.png',
};

const coverage = [
    'imagen1.jpeg',
    'image(20261211-173159).webp',
    'image(20261211-173218).png',
    'imagen2.jpeg',
    'imagen3.jpeg',
    'imagen4.jpeg'
];

const links = [
    'v/1N2FczA1cv',
    'r/1AHPAMaf4p',
    'v/18gZi4M86v',
    'v/1CYAQoiRwu',
    '1EPKMjerMx',
    'p/1K1CgrycmV',
    '1AU8Bojz6c'
];

const sections = [
    ['Qué comunicamos', 'Campañas y cobertura', imgs.guardian, imgs.mujer],
    ['A quiénes llegamos', 'Resultados y audiencia', '699 mil', '+34%'],
    ['Nuestros avances', 'Fortalecimiento institucional', '▤', '▣'],
    ['Lo que viene', 'Prioridades 2027', '2026', '2027']
];

const $ = id => document.getElementById(id);
let current = 0;

const paperImage = (file, position) => `<img class="paper ${position}" src="${A + file}" alt="">`;

const paper = (x, c) => x.endsWith('.webp')
    ? paperImage(x, c)
    : `<span class="paper ${c}">${x}</span>`;

$('folders').innerHTML = sections.map((s, i) => `
    <button class="folder" data-section="${i}">
        <span class="rear"></span>
        ${paper(s[2], 'one')}
        ${paper(s[3], 'two')}
        <span class="front">
            <small>CARPETA 0${i + 1}</small>
            <strong>${s[0]}</strong>
            <span>${s[1]}</span>
        </span>
    </button>
`).join('');

const art = (name, file, desc, stats = []) => `
    <article class="art" tabindex="0" data-entrance="card">
        <div class="card art-front">
            <img data-zoom src="${A + file}" alt="${name}">
            <h3>${name}</h3>
        </div>
        <div class="card art-back">
            <p>${desc}</p>
            ${stats.length ? `
                <ul class="art-stats" aria-label="Estadísticas de la campaña">
                    ${stats.map(stat => `<li>${stat}</li>`).join('')}
                </ul>
            ` : ''}
        </div>
    </article>
`;

const card = (name, desc) => `
    <article class="card">
        <h3>${name}</h3>
        <p>${desc}</p>
    </article>
`;

const heading = (n, t, d) => `
    <p class="eyebrow">CARPETA 0${n}</p>
    <h2>${t}</h2>
    <p class="lead">${d}</p>
`;

const metric = (value, label) => `
    <article class="card">
        <strong class="metric">${value}</strong>
        <h4>${label}</h4>
    </article>
`;

const audienceBar = (label, percent, max = 100, prefix = '') => `
    <li class="audience-bar" data-entrance="bar">
        <div class="audience-bar-label">
            <span>${label}</span>
            <strong class="metric">${prefix}${percent.toLocaleString('es-ES')}%</strong>
        </div>
        <div class="audience-bar-track" aria-hidden="true">
            <span style="width: ${(percent / max * 100).toFixed(2)}%"></span>
        </div>
    </li>
`;

const audienceGrowthMax = 125;

const advance = (name, description, firstImage, secondImage) => `
    <article class="advance">
        <div class="folder mini" aria-hidden="true">
            <span class="rear"></span>
            ${firstImage ? paperImage(firstImage, 'one') : ''}
            ${secondImage ? paperImage(secondImage, 'two') : ''}
            <span class="front"><strong>${name}</strong></span>
        </div>
        <p>${description}</p>
    </article>
`;

const pages = [
    // Qué comunicamos
    () => heading(1, 'Comunicamos con propósito.', 'Campañas, iniciativas y cobertura de actividades.') + `
        <div class="grid campaign-grid">
            ${art(
                'Nuestra Tierra Nuestra Voz',
                imgs.tierra,
                'Sensibilizar sobre el cuidado del ambiente y promover la participación comunitaria mediante acciones responsables que contribuyan a la protección de nuestros bienes naturales.',
                ['10 videos', '10 infografías', '3 trifolios', '2 presentaciones']
            )}
            ${art(
                'Somos Tierra Viva',
                imgs.tierraViva,
                'Promover prácticas sostenibles y fortalecer la capacidad de adaptación de las comunidades frente al cambio climático.',
                ['4 videos', '1 cuña radial', '2 infografías']
            )}
            ${art(
                'Guardianes del Ambiente',
                imgs.guardian,
                'Sensibilizar sobre la protección de los bienes naturales y la importancia de quienes defienden nuestros territorios.',
                ['4 videos', '2 infografías', '1 cuña radial']
            )}
            ${art(
                'Territorios Vivos',
                imgs.nahua,
                'Amplificar las voces de las comunidades y visibilizar su lucha por la municipalización, identidad y reconocimiento territorial.',
                ['2 videos', '1 cuña radial', '6 infografías']
            )}
            ${art(
                '25N y 16 días de activismo',
                imgs.mujer,
                'Sensibilizar sobre la violencia contra las mujeres y visibilizar sus exigencias de justicia, protección y una vida libre de violencia.',
                ['16 infografías', '4 videos']
            )}
            ${art(
                'Ecogeneración',
                imgs.ecogeneracion,
                'Promover la conciencia ambiental y la participación activa frente a los desafíos del cambio climático.',
                ['2 videos', '4 infografias', '3 cuñas radiales']
            )}
            ${art(
                'Accesibilidad universal y reforma de la Ley de Protección de los Hondureños Migrantes y sus Familias',
                imgs.inclusion,
                'Visibilizar la importancia de la inclusión, la accesibilidad y la protección de los derechos de la población migrante.',
                ['10 videos', '10 infografias, 4 cuñas radiales']
            )}
            ${art(
                'Crisis Migratoria',
                imgs.migratoria,
                'Sensibilizar sobre la realidad de las personas migrantes y la importancia de garantizar sus derechos y dignidad.',
                ['7 videos', '15 infografias']
            )}
        </div>

        <h3>Cobertura y visibilidad institucional</h3>
        <p class="lead">
            La comunicación acerca a nuestras audiencias a la realidad de los territorios, visibiliza los procesos
            que acompaña ASONOG y da a conocer las acciones que contribuyen a la transformación de las comunidades.
        </p>
        <div class="strip">
            ${coverage.map((f, i) => `
                <img data-zoom data-entrance="card" src="${A + f}" alt="Cobertura institucional ${i + 1}">
            `).join('')}
        </div>
    `,

    // A quiénes llegamos
    () => `
        <div class="audience-page">
            <section class="audience-panel audience-summary" aria-labelledby="audience-title">
                <p class="eyebrow">CARPETA 02 / COMUNICACIÓN</p>
                <h2 id="audience-title">Nuestra comunicación llega más lejos.</h2>

                <div class="audience-overview">
                    <div class="audience-highlight">
                        <p class="audience-period">Resultados 2026</p>
                        <div class="audience-figure">
                            <strong class="metric">699,7</strong>
                            <span class="audience-unit">mil</span>
                        </div>
                        <h3>Visualizaciones</h3>
                        <p class="audience-growth">
                            <span aria-hidden="true">↑</span> <strong class="change">34%</strong> de crecimiento
                        </p>
                    </div>
                    <section class="audience-growth-chart" aria-labelledby="audience-growth-title">
                        <h3 id="audience-growth-title">Así crecieron nuestros indicadores</h3>
                        <ul class="audience-bars" role="list">
                            ${audienceBar('Seguidores', 118.3, audienceGrowthMax, '+')}
                            ${audienceBar('Clics en enlaces', 102.9, audienceGrowthMax, '+')}
                            ${audienceBar('Interacciones', 13.8, audienceGrowthMax, '+')}
                            ${audienceBar('Visitas', 4.2, audienceGrowthMax, '+')}
                        </ul>
                    </section>
                </div>

                <p class="audience-caption">Las visualizaciones no equivalen a personas únicas.</p>
            </section>

            <section class="audience-section" aria-labelledby="audience-profile-title">
                <h3 id="audience-profile-title">¿Quiénes nos siguen?</h3>
                <div class="audience-metrics">
                    ${metric('12.576', 'Seguidores totales')}
                    ${metric('82%', 'En Honduras')}
                    ${metric('25–44', 'Edades predominantes')}
                </div>
                <section class="audience-panel audience-demographics" aria-labelledby="audience-gender-title">
                    <h4 id="audience-gender-title">Distribución por género</h4>
                    <ul class="audience-bars" role="list">
                        ${audienceBar('Mujeres', 64.8)}
                        ${audienceBar('Hombres', 35.2)}
                    </ul>
                    <p class="audience-caption">Principales ciudades · Tegucigalpa 17,1% · Santa Rosa de Copán 10,2% · San Pedro Sula 6,1%.</p>
                </section>
            </section>

            <section class="audience-section" aria-labelledby="audience-comparison-title">
                <h3 id="audience-comparison-title">Comparativa · 11 nov – 10 dic</h3>
                <div class="audience-metrics">
                    ${metric('64', 'Contenidos publicados')}
                    ${metric('3,1×', 'Seguidores frente a páginas similares')}
                    ${metric('2.068', 'Interacciones')}
                </div>
            </section>

            <p class="note">
                Fuente: capturas de Meta Business Suite compartidas. El perfil corresponde a seguidores.
                Ranking de publicaciones pendiente.
            </p>
        </div>
    `,

    // Nuestros avances
    () => heading(3, 'Más allá de las publicaciones.', 'Construimos las bases de una comunicación más organizada y coherente.') + `
        <div class="grid advance-grid">
            ${advance(
                'Plantillas institucionales',
                'Diseño de recursos para fortalecer la identidad visual y estandarizar materiales.',
                'plantillas1.jpeg',
                'plantillas2.jpeg'
            )}
            ${advance(
                'Manual interno de comunicaciones',
                'Desarrollo de lineamientos para orientar los procesos de comunicación.',
                'protocolo.jpeg',
                'protocolo2.jpeg'
            )}
            ${advance(
                'Repositorios de proyectos',
                'Organización de materiales, recursos y evidencias.',
                imgs.repositorio,
                imgs.repositorio2,
            )}
            ${advance(
                'Nueva página web',
                'Diseño de la propuesta institucional para su implementación en 2027.',
                'pagina1.png',
                'pagina2027.png'
            )}
        </div>
        <p class="note">Algunas imágenes de los avances están pendientes.</p>
    `,

    // Lo que viene
    () => heading(4, 'Lo que viene.', 'Aprendizajes y prioridades para 2027') + `
        <p class="bigquote">De comunicar acciones a comunicar procesos.</p>

        <article class="plan">
            <small>PRIORIDAD ESTRATÉGICA · 2027</small>
            <h2>Plan de Comunicaciones</h2>
            <p>
                Se contará con un plan de comunicaciones para fortalecer la visibilización de cada proyecto,
                articulando la planificación con los equipos técnicos desde el inicio.
            </p>
            <div class="steps">
                <span>01 · Planificar</span>
                <span>02 · Documentar</span>
                <span>03 · Visibilizar</span>
                <span>04 · Evaluar</span>
            </div>
        </article>

        <div class="grid">
            ${card('Planificación conjunta', 'Coordinar con los equipos técnicos desde el inicio de los procesos.')}
            ${card('Documentación territorial', 'Fortalecer el registro de experiencias, resultados y voces comunitarias.')}
            ${card('Comunicación digital', 'Implementar la página web y monitorear periódicamente las redes.')}
            ${card('Organización interna', 'Consolidar los lineamientos y repositorios institucionales.')}
        </div>
        <p class="note">Prioridades propuestas para validación.</p>
        <p class="motto">Comunicar también es <strong>transformar.</strong></p>
    `
];

const entranceObserver = typeof IntersectionObserver === 'function'
    ? new IntersectionObserver((entries, observer) => {
        for (const { target, isIntersecting } of entries) {
            if (!isIntersecting) continue;

            target.classList.replace('entrance-pending', 'entrance-visible');
            observer.unobserve(target);
        }
    }, { rootMargin: '0px 0px -24px' })
    : null;

function show(i) {
    entranceObserver?.disconnect();
    current = i;
    $('home').hidden = true;
    $('detail').hidden = false;
    $('content').innerHTML = pages[i]();
    $('content').classList.remove('enter');
    void $('content').offsetWidth;
    $('content').classList.add('enter');

    if (i === 1) animateMetrics();
    window.scrollTo(0, 0);

    if (entranceObserver && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        $('content').querySelectorAll('[data-entrance]').forEach(element => {
            element.classList.add('entrance-pending');
            entranceObserver.observe(element);
        });
    }
}

function home() {
    entranceObserver?.disconnect();
    $('home').hidden = false;
    $('detail').hidden = true;
    window.scrollTo(0, 0);
}

$('folders').addEventListener('click', e => {
    const b = e.target.closest('[data-section]');
    if (b) show(+b.dataset.section);
});

$('back').onclick = home;

$('full').onclick = async () => {
    try {
        if (document.fullscreenElement) {
            await document.exitFullscreen();
        } else {
            await document.documentElement.requestFullscreen();
        }
    } catch {
        alert('Usa F11 para pantalla completa.');
    }
};

$('content').onclick = e => {
    const image = e.target.matches('[data-zoom]')
        ? e.target
        : e.target.closest('.art-back')?.parentElement.querySelector('[data-zoom]');

    if (image) {
        $('large').src = image.src;
        $('large').alt = image.alt;
        $('viewer').showModal();
    }
};

$('close').onclick = () => $('viewer').close();

$('viewer').onclick = e => {
    if (e.target === $('viewer')) $('viewer').close();
};

document.addEventListener('keydown', e => {
    if ($('viewer').open || $('detail').hidden) return;
    if (e.key === 'ArrowRight' && current < 3) show(current + 1);
    if (e.key === 'ArrowLeft' && current > 0) show(current - 1);
});

let metricRun = 0;

function animateMetrics() {
    const run = ++metricRun;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const items = [...document.querySelectorAll('.metric,.change')]
        .map(el => {
            const original = el.textContent;
            const m = original.match(/^([+]?)([\d.,]+)(.*)$/);
            if (!m || m[3].startsWith('–')) return null;

            const value = Number(m[2].replace(/\./g, '').replace(',', '.'));
            const decimals = m[2].includes(',') ? m[2].split(',')[1].length : 0;
            return { el, original, m, value, decimals };
        })
        .filter(Boolean);

    const start = performance.now();

    function frame(now) {
        if (run !== metricRun || current !== 1 || $('detail').hidden) return;

        const p = Math.min(1, (now - start) / 1800);
        const q = 1 - (1 - p) ** 3;

        items.forEach(({ el, original, m, value, decimals }) => {
            el.textContent = p === 1
                ? original
                : m[1] + (value * q).toLocaleString('de-DE', {
                    minimumFractionDigits: decimals,
                    maximumFractionDigits: decimals
                }) + m[3];
        });

        if (p < 1) requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
}
