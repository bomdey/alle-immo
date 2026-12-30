'use strict';

document.documentElement.classList.add('js');

// Mobile Navigation
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('#hauptnavigation');

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
}

toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));

nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false);
    toggle.focus();
  }
});

// Aktuelles Jahr im Footer
document.querySelector('#jahr').textContent = new Date().getFullYear();
