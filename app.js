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
    alcanceDigital: 'alcance-digital.jpg',
    audienciaHondurena: 'audiencia-hondurena.jpg',
    protocolo1: 'protocolo.jpeg',
    protocolo2: 'protocolo2.jpeg',
    plantillas1: 'plantillas1.jpeg',
    plantillas2: 'plantillas2.jpeg',
    repositorio: 'repositorio1.png',
    repositorio2: 'repositorio2.png',
    pagina: 'pagina1.png',
    pagina2027: 'pagina2027.png',
    año1: '2026.jpeg',
    año2: '2027.jpeg',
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
    ['A quiénes llegamos', 'Resultados y audiencia', imgs.alcanceDigital, imgs.audienciaHondurena],
    ['Nuestros avances', 'Fortalecimiento institucional', imgs.plantillas1, imgs.pagina2027],
    ['Lo que viene', 'Prioridades 2027', imgs.año1, imgs.año2]
];

const $ = id => document.getElementById(id);
let current = 0;

const paperImage = (file, position) => `<img class="paper ${position}" src="${A + file}" alt="">`;

const paper = (x, c) =>
    ['.webp', '.png', '.jpg', '.jpeg'].some(ext => x.toLowerCase().endsWith(ext))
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
                <p><b>Productos:</b></p>
                <ul class="art-stats" aria-label="Estadísticas de la campaña">
                    ${stats.map(stat => `<li>${stat}</li>`).join('')}
                </ul>
            ` : ''}
        </div>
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

const audiencePercent = value => `${value.toLocaleString('es-ES')}%`;

const audienceBar = (label, percent, max = 100, prefix = '') => `
    <li class="audience-bar" data-entrance="bar">
        <div class="audience-bar-label">
            <span>${label}</span>
            <strong class="metric">${prefix}${audiencePercent(percent)}</strong>
        </div>
        <div class="audience-bar-track" aria-hidden="true">
            <span style="width: ${(percent / max * 100).toFixed(2)}%"></span>
        </div>
    </li>
`;

const audienceGrowthMax = 125;
const audienceWomenShare = 64.8;
const audienceCityScale = 20;

const advance = (name, description, firstImage, secondImage) => `
    <article class="advance" data-entrance="card">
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
                ['10 videos', '10 infografias', '4 cuñas radiales']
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
                <dl class="audience-profile-metrics">
                    <div>
                        <dt>Comunidad total</dt>
                        <dd><strong class="metric">12.576</strong><span>Seguidores</span></dd>
                    </div>
                    <div>
                        <dt>Audiencia nacional</dt>
                        <dd><strong class="metric">82%</strong><span>Honduras</span></dd>
                    </div>
                    <div>
                        <dt>Edad predominante</dt>
                        <dd><strong class="metric">25–44</strong><span>Años</span></dd>
                    </div>
                </dl>
                <div class="audience-profile-charts">
                    <section class="audience-panel audience-demographics audience-gender" aria-labelledby="audience-gender-title">
                        <h4 id="audience-gender-title">Distribución por género</h4>
                        <div class="audience-donut" style="--audience-women-share: ${audienceWomenShare}%" aria-hidden="true">
                            <div class="audience-donut-center">
                                <strong>${audiencePercent(audienceWomenShare)}</strong>
                                <span>Mujeres</span>
                            </div>
                        </div>
                        <ul class="audience-gender-legend" role="list">
                            <li><span>Mujeres</span><strong>${audiencePercent(audienceWomenShare)}</strong></li>
                            <li><span>Hombres</span><strong>${audiencePercent(100 - audienceWomenShare)}</strong></li>
                        </ul>
                    </section>
                    <section class="audience-panel audience-demographics audience-cities" aria-labelledby="audience-cities-title">
                        <h4 id="audience-cities-title">Principales ciudades</h4>
                        <ul class="audience-bars" role="list">
                            ${audienceBar('Tegucigalpa', 17.1, audienceCityScale)}
                            ${audienceBar('Santa Rosa de Copán', 10.2, audienceCityScale)}
                            ${audienceBar('San Pedro Sula', 6.1, audienceCityScale)}
                        </ul>
                        <p class="audience-cities-caption">Ciudades con mayor presencia de seguidores.</p>
                    </section>
                </div>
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
                imgs.plantillas1,
                imgs.plantillas2,
            )}
            ${advance(
                'Manual interno de comunicaciones',
                'Desarrollo de lineamientos para orientar los procesos de comunicación.',
                imgs.protocolo1,
                imgs.protocolo2,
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
                imgs.pagina,
                imgs.pagina2027,
            )}
        </div>
    `,

    // Lo que viene
    () => `
        <div class="future-page">
            <section class="future-hero" aria-labelledby="future-title">
                <div class="future-hero-copy">
                    <p class="eyebrow">CARPETA 04</p>
                    <h2 id="future-title">Lo que viene.</h2>
                    <p class="lead">Aprendizajes y prioridades para 2027</p>
                    <p class="future-shift">De comunicar acciones<br><strong>a comunicar procesos.</strong></p>
                </div>
                <div class="future-hero-art" aria-hidden="true">
                    <img src="${A + imgs.año2}" alt="" width="331" height="365">
                </div>
            </section>

            <section class="future-plan" aria-labelledby="future-plan-title" data-entrance="card">
                <p class="eyebrow">PRIORIDAD ESTRATÉGICA · 2027</p>
                <h3 id="future-plan-title">Plan de Comunicaciones</h3>
                <p class="future-plan-summary">
                    Se contará con un plan de comunicaciones para fortalecer la visibilización de cada proyecto,
                    articulando la planificación con los equipos técnicos desde el inicio.
                </p>
                <ol class="future-steps" role="list" aria-label="Etapas del plan">
                    <li><span class="future-step-number" aria-hidden="true">01</span>Planificar</li>
                    <li><span class="future-step-number" aria-hidden="true">02</span>Documentar</li>
                    <li><span class="future-step-number" aria-hidden="true">03</span>Visibilizar</li>
                    <li><span class="future-step-number" aria-hidden="true">04</span>Evaluar</li>
                </ol>
            </section>

            <section class="future-priorities" aria-labelledby="future-priorities-title">
                <div class="future-priorities-heading">
                    <h3 id="future-priorities-title">Líneas de trabajo</h3>
                </div>
                <div class="future-priorities-grid">
                    ${[
                        ['Planificación conjunta', 'Coordinar con los equipos técnicos desde el inicio de los procesos.'],
                        ['Documentación territorial', 'Fortalecer el registro de experiencias, resultados y voces comunitarias.'],
                        ['Comunicación digital', 'Implementar la página web y monitorear periódicamente las redes.'],
                        ['Organización interna', 'Consolidar los lineamientos y repositorios institucionales.']
                    ].map(([title, desc]) => `
                        <article class="card future-priority" data-entrance="card">
                            <h4>${title}</h4>
                            <p>${desc}</p>
                        </article>
                    `).join('')}
                </div>
            </section>

            <p class="motto future-closing" data-entrance="card">Comunicar también es <strong>transformar.</strong></p>
            <button type="button" class="future-next" data-section="4">Ver cierre</button>
        </div>
    `,
    () => {
        const year = '2027';
        const digits = Array.from(year, digit =>
            `<span aria-hidden="true">${digit}</span>`
        ).join('');

        return `
            <section class="thank-you" aria-labelledby="thank-you-title">
                <div class="thank-you-year" role="img" aria-label="${year}">${digits}</div>
                <div class="thank-you-copy">
                    <h2 id="thank-you-title">Un año termina. Una nueva historia comienza.</h2>
                    <p class="thank-you-message">Un nuevo año para fortalecer nuestra comunicación y visibilizar el impacto de nuestras acciones.</p>
                    <p class="thank-you-note">¡Muchas gracias!</p>
                </div>
            </section>
        `;
    }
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

document.querySelector('main').addEventListener('click', e => {
    const button = e.target.closest('button[data-section]');
    if (button) show(Number(button.dataset.section));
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
    if (e.key === 'ArrowRight' && current < pages.length - 1) show(current + 1);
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
