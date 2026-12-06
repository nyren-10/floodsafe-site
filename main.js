// Shared layout for the five project pages.
const siteHeader = document.querySelector('[data-site-header]');
const siteFooter = document.querySelector('[data-site-footer]');
if (siteHeader && siteFooter) {
    siteHeader.innerHTML = `<a class="brand" href="index.html" aria-label="Floodsafe home"><svg viewBox="0 0 32 32" aria-hidden="true">
                <path d="M16 2 29 9v14l-13 7L3 23V9Z" fill="none" stroke="currentColor" stroke-width="2" />
                <path d="M6 17q5-6 10 0t10 0M6 22q5-6 10 0t10 0" fill="none" stroke="currentColor" stroke-width="2" />
            </svg>floodsafe<span class="brand-dot">.</span></a>
        <nav class="site-menu" aria-label="Main navigation">
            <button type="button" class="nav-cta menu-toggle" aria-expanded="false" aria-controls="site-links">Menu</button>
            <div class="site-links" id="site-links">
                <a class="site-page" href="index.html">Home</a>
                <a class="site-page" href="data.html">Data</a>
                <a class="site-page" href="model.html">Model</a>
                <a class="site-page" href="journey.html">Journey</a>
                <a class="site-page" href="system.html">The System</a>
            </div>
        </nav>`;
    siteFooter.innerHTML = `<a class="brand" href="index.html">floodsafe<span class="brand-dot">.</span></a>
        <p>Geographic insight. A foundation for safer planning.</p><a href="#main">Back to top ↑</a>`;
    const activeLink = siteHeader.querySelector(`[href="${document.body.dataset.page}.html"].site-page`);
    if (activeLink) activeLink.setAttribute('aria-current', 'page');

    const menu = siteHeader.querySelector('.site-menu');
    const toggle = menu.querySelector('button');
    toggle.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
    });
    menu.addEventListener('keydown', event => {
        if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
            toggle.setAttribute('aria-expanded', 'false');
            toggle.focus();
        }
    });
    menu.addEventListener('focusout', event => {
        if (!menu.contains(event.relatedTarget)) toggle.setAttribute('aria-expanded', 'false');
    });
}

document.querySelectorAll('a[href^="#"]').forEach(link=>{link.addEventListener('click',()=>{const target=document.querySelector(link.getAttribute('href')==='#'?'body':link.getAttribute('href'));if(target && target.id==='main'){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}});});
// BEGIN FIRST MODEL JS
const modelSection = document.getElementById('first-model');
if (modelSection) {
    const tests = modelSection.querySelectorAll('[data-model-test]');
    const areas = modelSection.querySelectorAll('[data-model-area]');
    const status = modelSection.querySelector('.model-state');

    tests.forEach(button => {
        button.addEventListener('click', () => {
            const selected = button.dataset.modelTest;
            tests.forEach(test => test.setAttribute('aria-pressed', String(test === button)));
            areas.forEach(area => {
                area.classList.toggle('model-hidden-area', area.dataset.modelArea === selected);
            });
            status.textContent = 'Area ' + selected + ' is hidden from the model.';
        });
    });
}
// END FIRST MODEL JS
