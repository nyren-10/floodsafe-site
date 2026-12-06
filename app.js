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
