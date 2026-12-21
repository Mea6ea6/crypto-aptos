const modal = document.querySelector('#modal');
const openButtons = document.querySelectorAll('.header__update, .main__btn');
const closeButtons = document.querySelectorAll('.modal__close, .modal__update');
const chips = document.querySelectorAll('.modal__chip');

openButtons.forEach((button) => button.addEventListener('click', () => modal.showModal()));
closeButtons.forEach((button) => button.addEventListener('click', () => modal.close()));

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const active = chip.getAttribute('aria-pressed') !== 'true';
    chip.setAttribute('aria-pressed', String(active));
    chip.classList.toggle('modal__chip_active', active);
  });
});
