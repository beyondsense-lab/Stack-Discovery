import { initNavigation } from './navigation.js';
import { initSearch } from './search.js';
import { renderPage } from './render.js';
import { enhanceSeo } from './seo.js';
import { initAnimations } from './animations.js';
import { initNewsletter } from './newsletter.js';

document.addEventListener('DOMContentLoaded', async () => {
  initNavigation();
  await renderPage();
  initSearch();
  enhanceSeo();
  initAnimations();
  initNewsletter();
});
