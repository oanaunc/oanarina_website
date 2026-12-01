const filters = document.querySelector('.archive-filters');
const buttons = [...filters.querySelectorAll('button')];
const cards = [...document.querySelectorAll('.archive-grid > li')];
const status = document.querySelector('.archive-status');

function filterArchive(selected) {
    let visible = 0;
    for (const card of cards) {
        card.hidden = Boolean(selected.dataset.filter && card.dataset.category !== selected.dataset.filter);
        if (!card.hidden) visible += 1;
    }
    for (const button of buttons) {
        button.setAttribute('aria-pressed', String(button === selected));
    }
    status.textContent = `${visible} ${visible === 1 ? 'article' : 'articles'}`;
}

for (const button of buttons) {
    button.addEventListener('click', () => filterArchive(button));
}
filterArchive(buttons[0]);
filters.hidden = false;
