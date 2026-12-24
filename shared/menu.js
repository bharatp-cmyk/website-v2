/* The menu on every page. Add a page here once its folder is live. */
{
  const PAGES = [['Social', 'social-impact'], ['People', 'people'], ['BFSI', 'bfsi']];
  const here = location.pathname, nav = document.createElement('nav');
  nav.className = 'menu'; nav.setAttribute('aria-label', 'Pages');
  nav.innerHTML = PAGES.map(([name, folder]) => `<a href="../${folder}/"${here.includes('/' + folder + '/') ? ' aria-current="page"' : ''}>${name}</a>`).join('');
  document.querySelector('header').insertBefore(nav, document.querySelector('header').lastElementChild);
}
