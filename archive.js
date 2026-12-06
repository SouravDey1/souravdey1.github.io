'use strict';

const search = document.getElementById('work-search');
const clearSearch = document.getElementById('clear-search');
const statusText = document.getElementById('work-count');
const sections = [...document.querySelectorAll('.archive-group')];
const navLinks = [...document.querySelectorAll('.archive-aside nav a')];
const normalize = text => text.toLocaleLowerCase().normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N}+#]+/gu, ' ').trim();

const catalog = sections.map(section => ({
  section,
  link: navLinks.find(link => link.hash === '#' + section.id),
  entries: [...section.querySelectorAll('.archive-entry')].map(element => ({
    element,
    terms: normalize(section.querySelector('h2').textContent + ' ' + element.textContent)
  }))
}));
const total = catalog.reduce((count, group) => count + group.entries.length, 0);

function filterArchive() {
  const words = normalize(search.value).split(/\s+/).filter(Boolean);
  let shown = 0;
  for (const group of catalog) {
    let matches = 0;
    for (const entry of group.entries) {
      const match = words.every(word => entry.terms.includes(word));
      entry.element.hidden = !match;
      if (match) matches++;
    }
    group.section.hidden = matches === 0;
    group.link.hidden = matches === 0;
    shown += matches;
  }
  document.getElementById('no-subjects').hidden = shown > 0;
  document.getElementById('no-matches').hidden = shown > 0;
  statusText.textContent = words.length ? shown + ' of ' + total + ' entries' : total + ' entries';
}

search.addEventListener('input', filterArchive);
clearSearch.addEventListener('click', () => {
  search.value = '';
  filterArchive();
  search.focus();
});
filterArchive();

