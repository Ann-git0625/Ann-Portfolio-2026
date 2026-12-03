/* Story case pages: section list (jump + current section) and the hero's play/demo button. */
(() => {
  const dialog = document.querySelector('#project-dialog');
  const content = document.querySelector('#dialog-content');
  if (!dialog || !content) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 899px)');
  let sections = [];
  let subs = [];
  let links = [];
  let frame = 0;

  function offset() {
    const bar = dialog.querySelector('.dialog-toolbar');
    const nav = content.querySelector('.story-nav');
    return (bar ? bar.getBoundingClientRect().height : 60) + (narrow.matches && nav ? nav.offsetHeight : 0) + 24;
  }

  function update() {
    frame = 0;
    if (!dialog.open || !sections.length) return;
    const mark = dialog.getBoundingClientRect().top + offset() + 12;
    let current = sections[0];
    sections.forEach(section => { if (section.getBoundingClientRect().top <= mark) current = section; });
    if (dialog.scrollTop + dialog.clientHeight >= dialog.scrollHeight - 2) current = sections[sections.length - 1];
    // Within 設計過程, also mark the subheading being read.
    let sub = null;
    subs.forEach(heading => { if (current.contains(heading) && heading.getBoundingClientRect().top <= mark) sub = heading; });
    links.forEach(link => {
      const active = link.hash === '#' + current.id || (sub && link.hash === '#' + sub.id);
      if (active) {
        if (!link.hasAttribute('aria-current')) {
          link.setAttribute('aria-current', 'location');
          if (narrow.matches && !link.classList.contains('is-sub')) link.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
      } else link.removeAttribute('aria-current');
    });
  }
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };

  function collect() {
    const article = content.querySelector('.story-case');
    sections = article ? [...article.querySelectorAll('.story-section')] : [];
    subs = article ? [...article.querySelectorAll('.story-section h4[id]')] : [];
    links = article ? [...article.querySelectorAll('.story-nav a')] : [];
    schedule();
  }

  // Hero media: swap the showcase image for the case's own video, demo or embed.
  function play(button) {
    const figure = button.closest('.story-case')?.querySelector('.story-hero-media');
    if (!figure) return;
    const open = figure.querySelector('.story-hero-player');
    if (open) {
      open.remove();
      button.textContent = button.dataset.label;
      button.setAttribute('aria-pressed', 'false');
      return;
    }
    const player = document.createElement('div');
    player.className = 'story-hero-player';
    const kind = button.dataset.storyPlay;
    let media;
    if (kind === 'video') {
      media = document.createElement('video');
      media.controls = true;
      media.playsInline = true;
      media.preload = 'auto';
      if (button.dataset.poster) media.poster = button.dataset.poster;
      media.src = button.dataset.src;
      media.setAttribute('aria-label', button.dataset.title || '介紹影片');
    } else {
      media = document.createElement('iframe');
      media.dataset.caseVideo = '';
      media.title = button.dataset.title || '作品示範';
      media.referrerPolicy = 'strict-origin-when-cross-origin';
      if (kind === 'youtube') {
        media.src = `https://www.youtube-nocookie.com/embed/${button.dataset.src}?autoplay=1&playsinline=1&rel=0`;
        media.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        media.allowFullscreen = true;
      } else {
        media.src = button.dataset.src;
      }
    }
    player.append(media);
    figure.append(player);
    if (media.tagName === 'VIDEO') media.play().catch(() => {});
    button.dataset.label = button.dataset.label || button.textContent;
    button.textContent = '← 返回作品圖';
    button.setAttribute('aria-pressed', 'true');
  }

  content.addEventListener('click', event => {
    const link = event.target.closest('.story-nav a');
    if (link) {
      const target = content.querySelector(link.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      event.stopPropagation();
      dialog.scrollTo({
        top: dialog.scrollTop + target.getBoundingClientRect().top - dialog.getBoundingClientRect().top - offset() + 12,
        behavior: reduced.matches ? 'auto' : 'smooth'
      });
      return;
    }
    const button = event.target.closest('[data-story-play]');
    if (button) { play(button); return; }
    const image = event.target.closest(ZOOM_IMAGES);
    if (image) zoom(image);
  });

  // Octave: click (or Enter) on an image opens the original in the site's image viewer;
  // a click anywhere on the viewer, or Esc, closes it. The page itself never changes.
  const ZOOM_IMAGES = '.story-case[data-case-key="octave"] :is(.story-figure, .story-hero-media) img';
  const viewer = document.querySelector('#hanazono-lightbox');
  const viewerImage = document.querySelector('#hanazono-lightbox-image');
  function zoom(image) {
    if (!viewer || !viewerImage || !window.PortfolioDialog) return;
    viewer.classList.remove('is-board');
    const board = viewer.querySelector('.board-preview');
    if (board) { board.hidden = true; board.replaceChildren(); }
    viewerImage.hidden = false;
    viewerImage.src = image.currentSrc || image.src;
    viewerImage.alt = image.alt;
    viewer.setAttribute('aria-label', image.alt || '圖片放大檢視');
    // Shown as large as the screen allows, but never past the image's own pixels, so it stays sharp.
    const w = image.naturalWidth, h = image.naturalHeight;
    if (w && h) {
      const maxW = innerWidth - Math.min(Math.max(32, innerWidth * 0.08), 96);
      const maxH = innerHeight - Math.min(Math.max(88, innerWidth * 0.12), 128);
      viewerImage.style.width = Math.round(w * Math.min(1, maxW / w, maxH / h)) + 'px';
    }
    viewer.addEventListener('close', () => {
      viewerImage.style.width = '';
      setTimeout(() => image.focus({ preventScroll: true }), 0);
    }, { once: true });
    window.PortfolioDialog.open(viewer);
    viewer.scrollTop = 0;
  }
  function markZoomable() {
    content.querySelectorAll(ZOOM_IMAGES).forEach(image => {
      image.tabIndex = 0;
      image.setAttribute('role', 'button');
      image.setAttribute('aria-haspopup', 'dialog');
    });
  }
  content.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const image = event.target.closest(ZOOM_IMAGES);
    if (!image) return;
    event.preventDefault();
    zoom(image);
  });

  // Previous / next case buttons in the toolbar, in the same order as the project cards.
  const toolbar = dialog.querySelector('.dialog-toolbar');
  const closeButton = toolbar?.querySelector('.dialog-close');
  const cards = () => [...document.querySelectorAll('.project-open[data-project]')];
  const neighbour = step => {
    const list = cards(), i = list.findIndex(card => card.dataset.project === content.dataset.project);
    return i < 0 ? null : list[(i + step + list.length) % list.length];
  };
  const caseName = card => card?.dataset.caseLabel || card?.querySelector('.card-copy h3')?.textContent || '';
  let pager = null;
  if (toolbar && closeButton) {
    pager = document.createElement('div');
    pager.className = 'story-pager';
    pager.innerHTML = '<button type="button" data-story-step="-1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg></button>'
      + '<button type="button" data-story-step="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>';
    toolbar.insertBefore(pager, closeButton);
    pager.addEventListener('click', event => {
      const button = event.target.closest('[data-story-step]');
      const target = button && neighbour(Number(button.dataset.storyStep));
      if (target) target.click();
    });
  }
  function labelPager() {
    if (!pager) return;
    pager.querySelectorAll('[data-story-step]').forEach(button => {
      const step = Number(button.dataset.storyStep), name = caseName(neighbour(step));
      const label = (step < 0 ? '上一個案例' : '下一個案例') + (name ? '：' + name : '');
      button.setAttribute('aria-label', label);
      button.title = label;
    });
  }

  new MutationObserver(() => { collect(); labelPager(); markZoomable(); }).observe(content, { childList: true });
  dialog.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  dialog.addEventListener('close', () => {
    content.querySelectorAll('.story-hero-player').forEach(player => player.remove());
    cancelAnimationFrame(frame);
    frame = 0;
  });
  collect();
  markZoomable();
})();
