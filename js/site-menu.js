// Edit the site's navigation here. The same template runs in local previews
// and renders static HTML in the deployment workflow.
(function () {
  'use strict';

  function siteMenu(page) {
    // These destinations also appear in the row of shortcut icons.
    const artBlog = 'https://arthistory101.blog/';
    const musicBlog = 'https://rockfest.blog/';
    const codingBlog = 'https://artofcoding.blog/';
    const chess = 'https://oanarinaldi.com/4d_chess/';
    const cube = 'https://oanarinaldi.com/rubik_4D/';
    const quiz = 'https://oanarinaldi.com/car_quiz/';

    function item(href, label) {
      const current = href === page ? ' aria-current="page"' : '';
      return `<li><a href="${href}"${current}>${label}</a></li>`;
    }

    return `<header class="header-area">
  <div class="oneMusic-main-menu">
    <div class="classy-nav-container breakpoint-off">
      <div class="container">
        <nav class="classy-navbar justify-content-between" id="oneMusicNav">
          <div class="brand-social-wrap">
            <a href="index.html" class="nav-brand"><img src="img/core-img/logo.png" alt="Oana Rinaldi"></a>
            <a class="nav-social-icon nav-social-ig" href="https://www.instagram.com/oanarinaldi" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/></svg></a>
            <a class="nav-social-icon nav-social-tt" href="https://www.tiktok.com/@oanarinaldi?lang=en" target="_blank" rel="noopener" aria-label="TikTok"><svg viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z"/></svg></a>
          </div>
          <div class="classy-navbar-toggler" role="button" aria-label="Toggle navigation menu" tabindex="0">
            <span class="navbarToggler"><span></span><span></span><span></span></span>
          </div>
          <div class="classy-menu">
            <div class="classycloseIcon">
              <div class="cross-wrap"><span class="top"></span><span class="bottom"></span></div>
            </div>
            <div class="classynav">
              <ul>
                ${item('index.html', 'Home')}
                <li><a href="paintings.html">Art</a>
                  <ul class="dropdown">
                    ${item('artbio.html', 'Art Bio')}
                    ${item('aiart.html', 'AI Art')}
                    ${item('paintings.html', 'Paintings')}
                    ${item('drawings.html', 'Drawings')}
                    ${item('shop.html', 'Shop')}
                    ${item('exhibitions.html', 'Exhibitions')}
                    ${item('albums.html', 'Albums &#38; Books')}
                    ${item('photography.html', 'Photography')}
                    ${item('graphicdesign.html', 'Graphic Design')}
                    ${item('artvideos.html', 'Videos')}
                    ${item('aiartvideos.html', 'AI Art Videos')}
                    <li><a target="_blank" href="${artBlog}">Art History 101</a></li>
                  </ul>
                </li>
                <li><a href="musicvideos.html">Music</a>
                  <ul class="dropdown music-dropdown">
                    ${item('musicvideos.html', 'Music Videos')}
                    <li><a target="_blank" href="${musicBlog}">Rock Music Blog</a></li>
                    <li><a target="_blank" href="https://thepoeticpage.com/">Poetry Blog</a></li>
                    <li><a target="_blank" rel="noopener noreferrer" href="https://open.spotify.com/show/5EHOfrYOGfUSAWzCk8MwGg">Art History 101 Podcast</a></li>
                    <li><a target="_blank" rel="noopener noreferrer" href="https://www.patreon.com/cw/ArtHistory101">Art History 101 — Subscribe</a></li>
                  </ul>
                </li>
                <li><a href="jackets.html">Fashion</a>
                  <ul class="dropdown">
                    ${item('jackets.html', 'Jackets')}
                    ${item('purses.html', 'Purses')}
                    ${item('shoes.html', 'Shoes')}
                  </ul>
                </li>
                <li><a href="apps.html">Algorithms</a>
                  <ul class="dropdown algorithms-dropdown">
                    ${item('itbio.html', 'IT Bio')}
                    ${item('algorithmsbook.html', 'Algorithms')}
                    ${item('apps.html', 'Apps Online')}
                    ${item('photo-editor.html', 'Photo Editor for Mac')}
                    ${item('forma.html', 'Forma')}
                    ${item('code.html', 'Code Samples')}
                    <li><a target="_blank" href="${codingBlog}">Art of Coding</a></li>
                    <li><a href="https://oanarina-journal.pages.dev/" target="_blank" rel="noopener">Oanarina Journal</a></li>
                  </ul>
                </li>
                <li><a href="gamesbio.html">Games</a>
                  <ul class="dropdown games-dropdown">
                    ${item('gamesbio.html', 'Games Bio')}
                    ${item('throughlife.html', 'Snowboarding Through Life')}
                    ${item('dragon-wings.html', 'Dragon Wings')}
                    ${item('samurai-legends.html', 'Samurai Legends')}
                    ${item('eight-horizons.html', 'Eight Horizons')}
                    ${item('antique-road.html', 'Antique Road')}
                    ${item('racing-speed.html', 'Racing Speed')}
                    ${item('afterlight.html', 'Afterlight')}
                    ${item('chronicles.html', 'Chronicles Games')}
                    ${item('above-the-shadows.html', 'Above the Shadows')}
                    <li><a href="https://aetherfold4d.com/" target="_blank" rel="noopener">Aetherfold II 4D</a></li>
                    <li><a href="https://aetherfold4d.com/classic/" target="_blank" rel="noopener">Aetherfold 4D: The Lost Weave</a></li>
                    <li><a target="_blank" href="${chess}">4D Chess</a></li>
                    <li><a target="_blank" href="${cube}">Magic Cube 4D</a></li>
                    <li><a target="_blank" href="${quiz}">Car Quiz</a></li>
                  </ul>
                </li>
                <li><a href="architecture.html">Architecture</a>
                  <ul class="dropdown">
                    ${item('archibio.html', 'Archi Bio')}
                    ${item('architecture.html', 'Projects')}
                    ${item('furniture.html', 'Furniture')}
                    ${item('architectureapps.html', 'Architecture Apps')}
                    ${item('3dmodels.html', '3D Models')}
                    ${item('origami.html', 'Origami Polyhedra')}
                    ${item('archipublications.html', 'Publications')}
                    ${item('archi-tool.html', 'Archi Tool')}
                  </ul>
                </li>
                ${item('index.html#contact', 'Contact')}
              </ul>
              <div class="login-register-cart-button d-flex align-items-center">
                <div class="login-register-btn mr-50"><a target="_blank" href="${artBlog}" id="blogBtn" class="tooltip-btn" data-tooltip="Visit my Art History Blog"> <i class="fa fa-rss"></i></a></div>
                <div class="login-register-btn mr-50"><a target="_blank" href="https://www.saatchiart.com/en-ro/oanaunciuleanu" id="saatchiBtn" class="tooltip-btn" data-tooltip="Buy my Art on Saatchi Art" aria-label="Saatchi Art"><svg class="saatchi-art-icon" viewBox="0 0 100 100" width="24" height="24" aria-hidden="true" focusable="false" style="vertical-align:middle"><circle cx="50" cy="50" r="50" fill="var(--saatchi-background, #e00000)"/><image href="img/core-img/saatchi-art-wordmark.svg" width="100" height="100"></image></svg></a></div>
                <div class="login-register-btn mr-50"><a target="_blank" href="${codingBlog}" id="codingBlogBtn" class="tooltip-btn" data-tooltip="Visit my Coding Blog"><i class="fa fa-code"></i></a></div>
                <div class="login-register-btn mr-50"><a target="_blank" href="${musicBlog}" id="rockfestBtn" class="tooltip-btn" data-tooltip="Visit my Rock Music Blog"><i class="fa fa-music"></i></a></div>
                <div class="login-register-btn mr-50"><a target="_blank" href="${chess}" id="chessBtn" class="tooltip-btn" data-tooltip="Play my 4D Chess Game"><i class="fa fa-chess-piece"></i></a></div>
                <div class="login-register-btn mr-50"><a target="_blank" href="${cube}" id="rubikBtn" class="tooltip-btn" data-tooltip="Play my Magic Cube 4D"><i class="fa fa-rubik-cube"></i></a></div>
                <div class="login-register-btn mr-50"><a target="_blank" href="${quiz}" id="carQuizBtn" class="tooltip-btn" data-tooltip="Play my Car Logo Quiz"><i class="fa fa-car"></i></a></div>
              </div>
            </div>
            <div class="col-6 col-xl-2 text-right" data-aos="fade-down"></div>
          </div>
        </nav>
      </div>
    </div>
  </div>
</header>`;
  }

  if (typeof document === 'undefined') {
    module.exports = siteMenu;
    return;
  }

  const script = document.currentScript;
  const template = document.createElement('template');
  template.innerHTML = siteMenu(location.pathname.split('/').pop() || 'index.html');
  script.replaceWith(template.content);
})();
