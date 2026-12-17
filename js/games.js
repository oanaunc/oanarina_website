(() => {
  'use strict';
  const games = [...document.querySelectorAll('.game-list .game')];
  const filters = document.querySelector('.game-filters');
  const count = document.getElementById('game-count');

  function filter(platform) {
    for (const button of filters.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.value === platform));
    }
    let visible = 0;
    for (const game of games) {
      game.hidden = platform !== 'all' && !game.querySelector(`[data-platform="${platform}"]`);
      if (!game.hidden) visible++;
    }
    count.textContent = `${visible} games`;
  }
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button) filter(button.value);
  });

  // Populate the homepage animation from the catalogue before apps-orbit.js runs.
  const orbit = document.querySelector('.games-orbit');
  const cards = orbit.querySelector('.apps-orbit-cards');
  for (const game of games) {
    const card = document.createElement('a');
    card.className = 'apps-orbit-card';
    card.href = '#' + game.id;
    const label = document.createElement('span');
    label.textContent = game.querySelector('h3').textContent;
    card.append(game.querySelector('img').cloneNode(), label);
    card.addEventListener('click', () => {
      if (game.hidden) filter('all');
    });
    cards.append(card);
  }
  orbit.hidden = false;
})();
