'use strict';
document.documentElement.classList.add('js');
const menu = document.querySelector('.mobile-toggle');
const nav = document.getElementById('mainnav');
function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Open navigation');
}
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav.addEventListener('click', closeMenu);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    closeMenu();
    menu.focus();
  }
});
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const works = [...document.querySelectorAll('[data-group]')];
function filterWork(group) {
  let count = 0;
  for (const item of works) {
    item.hidden = group !== 'all' && item.dataset.group !== group;
    if (!item.hidden) count++;
  }
  for (const button of filterButtons) button.setAttribute('aria-pressed', String(button.dataset.filter === group));
  const code = document.getElementById('code');
  code.hidden = group !== 'all' && group !== 'software';
  code.classList.toggle('solo', group === 'software');
  document.getElementById('filter-status').textContent = count + (count === 1 ? ' project shown.' : ' projects shown.');
}
filterButtons.forEach(button => button.addEventListener('click', () => filterWork(button.dataset.filter)));
const slider = document.getElementById('slice');
if (slider) {
  const planes = {
    sagittal: {axis:'x', start:-47, step:10},
    axial: {axis:'z', start:-18, step:8},
    coronal: {axis:'y', start:-68, step:10}
  };
  const positions = {sagittal:5, axial:5, coronal:5};
  const buttons = [...document.querySelectorAll('[data-plane]')];
  let plane = 'sagittal';
  function showSlice() {
    const index = Number(slider.value);
    positions[plane] = index;
    const slice = planes[plane];
    const value = slice.start + slice.step * index;
    const coordinate = slice.axis + ' = ' + (value > 0 ? '+' : '') + value + ' mm';
    const name = plane[0].toUpperCase() + plane.slice(1);
    const image = document.getElementById('scan');
    image.src = 'assets/atlas/' + plane + '-' + String(index).padStart(2,'0') + '.webp';
    image.alt = name + ' section of the MNI152 reference brain at ' + coordinate;
    document.getElementById('plane-stamp').textContent = name;
    document.getElementById('coord').textContent = coordinate;
    document.getElementById('position').textContent = String(index + 1).padStart(2,'0') + ' / 11';
    slider.setAttribute('aria-valuetext', (index + 1) + ' of 11, ' + coordinate);
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    plane = button.dataset.plane;
    slider.value = positions[plane];
    for (const other of buttons) other.setAttribute('aria-pressed', String(other === button));
    showSlice();
  }));
  slider.addEventListener('input', showSlice);
}
const duty = document.getElementById('duty');
if (duty) {
  duty.addEventListener('input', () => {
    const percent = Number(duty.value);
    document.getElementById('boost-output').textContent = (5 / (1 - percent / 100)).toFixed(1) + ' V output';
    document.getElementById('duty-output').textContent = percent.toFixed(1) + '%';
  });
}
